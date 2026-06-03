# Feed de Publicaciones

Este proyecto implementa un feed social sencillo, sin usuarios ni autenticación, centrado en la interacción entre publicaciones, likes y comentarios. La aplicación está pensada para simular una plataforma de contenido visual con lógica de negocio realista pero acotada.

## Requerimientos

- Docker

## Resumen funcional

El sistema permite crear publicaciones con imagen, texto y descripción, agruparlas en **categorías** (Tecnología, Arte, Ciencia, etc.) y mostrarlas en un feed central que se puede **filtrar por categoría**. Cada publicación puede recibir likes y comentarios, y esas interacciones modifican cómo se percibe su importancia dentro del feed.

El comportamiento general del producto gira alrededor de tres ideas:

- **contenido**: las publicaciones son la unidad principal del sistema,
- **interacción**: likes y comentarios enriquecen cada publicación,
- **priorización**: el feed puede cambiar de orden según distintos criterios de relevancia.

El feed admite **múltiples modos de ordenamiento** —más recientes, más populares, más comentados y relevancia— implementados mediante el patrón **Strategy**, lo que permite cambiar el criterio de priorización sin modificar la lógica central.

## Lógica de negocio principal

La lógica del sistema no solo guarda datos, también construye una vista enriquecida del feed. Para cada publicación se calcula información derivada, como la cantidad de interacciones y una puntuación de relevancia que combina actividad reciente con volumen de participación.

Además, antes de persistir publicaciones y comentarios se aplica una validación/moderación para filtrar contenido problemático. La moderación utiliza **expresiones regulares fuzzy** que detectan palabras prohibidas incluso con caracteres intermedios (por ejemplo, "s p a m"). Las palabras prohibidas se gestionan desde un **panel de administración** en `/admin.html`.

El sistema también ejecuta efectos operativos cuando se crean interacciones (por ejemplo trazas y procesos internos de recálculo), reflejando un flujo típico de aplicaciones de contenido.

## Contexto técnico

La solución está construida con NestJS en backend, Prisma ORM y SQLite como almacenamiento local.

La base de datos es fija en `sqlite.db`

## Ejecución:

Para levantar todo el sistema con Docker:

1. `make setup`
2. `make run`

Este comando construye la imagen, instala dependencias dentro del contenedor, aplica migraciones Prisma, genera el cliente y arranca NestJS en modo watch.

En este flujo, los artefactos de compilación y cache de paquetes se mantienen dentro de volúmenes Docker para no ensuciar el directorio del proyecto.

La aplicación queda disponible en:

- `http://localhost:3000`
- `http://localhost:3000/docs`
- `http://localhost:5555` (Prisma Studio - Database Manager)

Comandos útiles:

- `make stop` para detener el contenedor
- `make logs` para ver logs en tiempo real

---

# Refactorización de arquitectura

Este documento detalla las decisiones arquitectónicas aplicadas durante la refactorización del proyecto. El objetivo principal es mejorar la mantenibilidad, testabilidad y separación de responsabilidades del código mediante la aplicación de Clean Architecture.

## Problemas identificados en la arquitectura original

El código base entregado utilizaba una arquitectura NestJS estándar donde los servicios combinaban lógica de negocio, acceso a datos y manejo de errores HTTP en una misma clase. Esto generaba tres problemas concretos:

**Acoplamiento al framework.** Los servicios inyectaban `PrismaService` directamente y ejecutaban consultas como `this.prisma.post.create()` en el mismo lugar donde aplicaban reglas de negocio. Esto hacía que el núcleo de la aplicación dependiera de detalles de infraestructura como Prisma o SQLite.

**Mezcla de responsabilidades.** Cada servicio validaba datos, ejecutaba moderación de contenido, consultaba la base de datos, calculaba métricas del feed y lanzaba excepciones HTTP. Esto viola el Principio de Responsabilidad Única (SRP) y dificulta los cambios en cualquiera de esas áreas.

**Falta de límites arquitectónicos.** No existían entidades de dominio propias, interfaces de repositorio ni casos de uso identificables. El flujo iba directamente del controlador al servicio y de ahí a Prisma, sin representación explícita de las reglas de negocio como objetos de dominio.

```typescript
// Ejemplo del código original
@Injectable()
export class PostsService {
    constructor(private readonly prisma: PrismaService) {}

    async create(data: CreatePostDto) {
        const text = `${data.title} ${data.description}`
        const moderation = await this.moderationService.moderate(text)
        if (!moderation.approved) throw new BadRequestException(moderation.reason)
        return this.prisma.post.create({ data })
    }
}
```

---

## Decisiones arquitectónicas aplicadas

### 1. Clean Architecture en cuatro capas

**Fundamento.** La aplicación carecía de separación entre la lógica de negocio y los detalles técnicos (NestJS, Prisma, HTTP). Cualquier cambio en la base de datos o en el framework afectaba directamente las reglas del negocio. Clean Architecture propone organizar el código en capas concéntricas donde las dependencias solo apuntan hacia adentro: el núcleo (dominio) no conoce nada del mundo exterior.

**Implementación.** Se reorganizó el código en cuatro capas con dependencias estrictamente unidireccionales:

```
src/
├── domain/              → Entidades, interfaces de repositorio, errores de dominio
├── application/         → Casos de uso, servicios de aplicación
├── infrastructure/      → Implementaciones de repositorios (Prisma), módulos NestJS
├── presentation/        → Controladores HTTP, DTOs, filtro global de excepciones
```

La capa de dominio es TypeScript puro: no importa nada de NestJS, Prisma ni Express. La capa de aplicación solo conoce las interfaces del dominio. La infraestructura implementa esas interfaces. La presentación se comunica exclusivamente con los casos de uso.

```
┌──────────────────────────────────────────────────┐
│  PRESENTATION (controllers, dtos, filters)       │
│  ┌────────────────────────────────────────────┐  │
│  │  APPLICATION (use cases)                   │  │
│  │  ┌──────────────────────────────────────┐  │  │
│  │  │  DOMAIN (entities, interfaces)       │  │  │
│  │  │  ┌────────────────────────────────┐  │  │  │
│  │  │  │  Sin imports externos          │  │  │  │
│  │  │  └────────────────────────────────┘  │  │  │
│  │  └──────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────┘  │
│  INFRASTRUCTURE (repositories, modules)          │
└──────────────────────────────────────────────────┘
         ▲ Dependencias hacia adentro (Dependency Rule)
```

### 2. Patrón Repository (Puertos y Adaptadores)

**Fundamento.** En el código original, los servicios llamaban directamente a `this.prisma.post.create()`, acoplando la lógica de negocio a Prisma. Si en el futuro se quisiera cambiar de base de datos o de ORM, habría que modificar todos los servicios. El patrón Repository resuelve esto definiendo interfaces en el dominio (puertos) e implementaciones concretas en infraestructura (adaptadores).

**Implementación.** Se definieron interfaces en `src/domain/repositories/` para cada agregado del dominio:

- `IPostRepository` — `create()`, `findAll()`, `findById()`, `getFeedPosts()`
- `ICommentRepository` — `listByPostId()`, `create()`
- `ILikeRepository` — `create()`
- `ICategoryRepository` — `findAll()`
- `IProhibitedWordRepository` — `findAll()`, `create()`, `delete()`

Cada interfaz es implementada por una clase en `src/infrastructure/repositories/` que utiliza Prisma internamente:

```typescript
// Dominio: define el contrato
export interface IPostRepository {
    create(data: PostCreateInput): Promise<Post>
    findAll(): Promise<Post[]>
    findById(id: string): Promise<Post | null>
    getFeedPosts(categoryId?: string): Promise<FeedPost[]>
}

// Infraestructura: implementa usando Prisma
@Injectable()
export class PrismaPostRepository implements IPostRepository {
    constructor(private readonly prisma: PrismaService) {}

    async create(data: PostCreateInput): Promise<Post> {
        const prismaPost = await this.prisma.post.create({ data })
        return this.toDomain(prismaPost)
    }

    private toDomain(prismaPost: any): Post {
        return new Post(
            prismaPost.id, prismaPost.title, prismaPost.description, prismaPost.imageUrl,
            prismaPost.categoryId ?? null, prismaPost.createdAt, prismaPost.updatedAt, 0, 0,
        )
    }
}
```

La inyección de dependencias se configura en los módulos de NestJS usando tokens string:

```typescript
@Module({
    providers: [
        { provide: IPostRepository, useClass: PrismaPostRepository },
        CreatePostUseCase,
    ],
    exports: [IPostRepository],
})
export class PostsModule {}
```

### 3. Patrón Use Case (Caso de uso)

**Fundamento.** En el código original, la lógica de cada operación (crear post, añadir like, etc.) estaba dispersa dentro de los servicios sin un límite claro. Cada servicio agrupaba múltiples operaciones, lo que dificultaba entender qué hacía exactamente el sistema y cómo probar cada flujo de forma aislada.

**Implementación.** Cada operación de negocio se modeló como una clase independiente con un único método `execute()`. Los casos de uso orquestan el flujo: reciben datos, consultan servicios de dominio y persisten a través de los repositorios. No contienen imports de infraestructura ni de presentación.

```typescript
@Injectable()
export class CreatePostUseCase {
    constructor(
        @Inject(IPostRepository) private readonly postRepository: IPostRepository,
        @Inject(IModerationService) private readonly moderationService: IModerationService,
    ) {}

    async execute(data: PostCreateInput): Promise<Post> {
        const text = `${data.title} ${data.description}`
        const moderation = await this.moderationService.moderate(text)
        if (!moderation.approved) {
            throw new ModerationRejectedError(moderation.reason ?? "Post bloqueado por moderación")
        }
        return this.postRepository.create(data)
    }
}
```

Los casos de uso creados fueron:

| Módulo | Casos de uso |
|--------|-------------|
| Posts | `CreatePostUseCase`, `FindAllPostsUseCase`, `GetFeedUseCase` |
| Comments | `CreateCommentUseCase`, `ListCommentsUseCase` |
| Likes | `AddLikeUseCase` |
| Categories | `FindAllCategoriesUseCase` |
| Moderation | `ModerateContentUseCase`, `ManageProhibitedWordsUseCase` |

### 4. Patrón Strategy para ordenamiento del feed

**Fundamento.** El feed admite múltiples modos de ordenamiento (`latest`, `mostLiked`, `mostCommented`, `relevance`). Implementar esto con condicionales (`if`/`switch`) dentro del controlador o del caso de uso violaría el principio Open/Closed y dificultaría agregar nuevos modos en el futuro.

**Implementación.** Se definió una interfaz `FeedRankingStrategy` con un método `rank()`. Cada modo tiene su propia implementación concreta. Una `FeedRankingStrategyFactory` selecciona la estrategia correcta según el parámetro `mode` recibido.

```typescript
interface FeedRankingStrategy {
    rank(posts: FeedPost[]): FeedPost[]
}

class LatestRankingStrategy implements FeedRankingStrategy {
    rank(posts: FeedPost[]): FeedPost[] {
        return [...posts].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    }
}

class MostLikedRankingStrategy implements FeedRankingStrategy {
    rank(posts: FeedPost[]): FeedPost[] {
        return [...posts].sort((a, b) => b.likesCount - a.likesCount)
    }
}

@Injectable()
export class FeedRankingStrategyFactory {
    forMode(mode: string): FeedRankingStrategy {
        if (mode === "mostLiked") return new MostLikedRankingStrategy()
        if (mode === "mostCommented") return new MostCommentedRankingStrategy()
        if (mode === "relevance") return new RelevanceRankingStrategy()
        return new LatestRankingStrategy()
    }
}
```

El caso de uso `GetFeedUseCase` delega el ordenamiento a la fábrica sin conocer los detalles de cada estrategia:

```typescript
@Injectable()
export class GetFeedUseCase {
    constructor(
        @Inject(IPostRepository) private readonly postRepository: IPostRepository,
        private readonly feedRankingFactory: FeedRankingStrategyFactory,
    ) {}

    async execute(mode: string, categoryId?: string) {
        const feedRows = await this.postRepository.getFeedPosts(categoryId)
        const ranked = this.feedRankingFactory.forMode(mode).rank(feedRows)
        return { mode, count: ranked.length, rows: ranked }
    }
}
```

### 5. Errores de dominio y Exception Filter

**Fundamento.** En el código original, los errores de negocio se manejaban como excepciones HTTP (`BadRequestException`, `NotFoundException`), acoplando el dominio al framework web. Si la aplicación cambiara de REST a GraphQL o a un sistema de mensajería, esos errores no tendrían sentido.

**Implementación.** Se crearon clases de error en la capa de dominio que extienden `Error`:

- `PostNotFoundError`
- `ProhibitedWordNotFoundError`
- `ModerationRejectedError`
- `InvalidLikeWeightError`

Un `GlobalExceptionFilter` en la capa de presentación captura estos errores y los mapea a códigos HTTP:

```typescript
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        if (exception instanceof PostNotFoundError) {
            return response.status(404).json({ statusCode: 404, message: exception.message })
        }
        if (exception instanceof ModerationRejectedError) {
            return response.status(400).json({ statusCode: 400, message: exception.message })
        }
        // ... resto de errores de dominio
    }
}
```

### Flujo de datos: creación de un post

Una petición `POST /api/posts` atraviesa las capas de la siguiente manera:

```
POST /api/posts { title, description, imageUrl, categoryId }
       │
       ▼
[PostsController]              ← Presentation: valida con CreatePostDto
       │
       ▼
[CreatePostUseCase]            ← Application: orquesta la lógica de negocio
       │
       ├──► [IModerationService.moderate()]
       │         └──► [IProhibitedWordRepository.findAll()]
       │
       └──► [IPostRepository.create()]
                 └──► [PrismaPostRepository.toDomain()]
                             └──► SQLite
       │
       ▼
Response { ok: true, payload: Post }
```

Cada capa tiene una responsabilidad única y ninguna conoce los detalles de implementación de las capas inferiores. El controlador desconoce cómo se persisten los datos; el caso de uso ignora que se utiliza Prisma; el repositorio no sabe cómo se estructuran las respuestas HTTP.

---

## Conclusión de la arquitectura

La refactorización aplicó Clean Architecture al servidor mediante cuatro decisiones principales:

1. **Separación en cuatro capas** con dependencias estrictamente inward, aislando el dominio de NestJS, Prisma y HTTP.
2. **Patrón Repository** con interfaces en el dominio e implementaciones en infraestructura, permitiendo cambiar de ORM sin afectar la lógica de negocio.
3. **Casos de uso como clases individuales**, cada uno con una única responsabilidad y testeable de forma independiente.
4. **Errores de dominio** separados de las excepciones HTTP, con un filtro global que realiza el mapeo entre capas.

El patrón Strategy se aplicó específicamente para el ordenamiento del feed, permitiendo agregar nuevos modos de ordenamiento sin modificar el código existente. Los patrones Facade y Observer fueron evaluados pero descartados por resultar redundantes o anticipar complejidad innecesaria para el alcance actual del proyecto.

La funcionalidad del sistema se mantiene idéntica: los mismos endpoints, las mismas validaciones y las mismas respuestas. El cambio es exclusivamente arquitectónico.
