export type ModerationResult = {
    approved: boolean
    reason?: string
    category?: string
}

export interface IModerationService {
    moderate(text: string): Promise<ModerationResult>
}
export const IModerationService = 'IModerationService'
