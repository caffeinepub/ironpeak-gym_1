import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Submission {
    language: string;
    address: string;
    phone: string;
    lastName: string;
    firstName: string;
}
export interface ContactInfo {
    email: string;
    address: string;
    phone: string;
}
export interface SiteConfig {
    tagline: string;
    gameTitle: string;
    twitterUrl: string;
    copyrightName: string;
    discordUrl: string;
    youtubeUrl: string;
}
export interface backendInterface {
    deleteSubmission(id: bigint): Promise<boolean>;
    getAllSubmissions(): Promise<Array<Submission>>;
    getContactInfo(): Promise<ContactInfo>;
    getSiteConfig(): Promise<SiteConfig>;
    setContactInfo(info: ContactInfo): Promise<void>;
    setSiteConfig(config: SiteConfig): Promise<void>;
    submit(details: Submission): Promise<bigint>;
}
