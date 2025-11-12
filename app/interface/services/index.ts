export interface ServiceResponse<T> {
    data?: T;
    status: "success" | "error" | "info";
    message?: string;
}

export interface ApiResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Book[];
}

export interface Book {
    id: number;
    title: string;
    authors: Author[];
    summaries: string[];
    editors: Person[];
    translators: Person[];
    subjects: string[];
    bookshelves: string[];
    languages: string[];
    copyright: boolean;
    media_type: string;
    formats: Formats;
    download_count: number;
}

export interface Author {
    name: string;
    birth_year: number | null;
    death_year: number | null;
}

export interface Person {
    name: string;
    birth_year?: number | null;
    death_year?: number | null;
}

export interface Formats {
    "text/html"?: string;
    "application/epub+zip"?: string;
    "application/x-mobipocket-ebook"?: string;
    "text/plain; charset=us-ascii"?: string;
    "application/rdf+xml"?: string;
    "image/jpeg"?: string;
    "application/octet-stream"?: string;
    [key: string]: string | undefined; // para posibles formatos adicionales
}
