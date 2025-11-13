import { ApiResponse, Book } from "../interface/services";
import { ServiceResponse } from "../interface/services";


const API_URL = process.env.API_URL || " https://gutendex.com/books/" //aqui se puede guardar la url  en un archivo .env sin necesidad de hardcodearlo


export const getBooks = async (page: number): Promise<ServiceResponse<Book[]>> => {
    try {
        const res = await fetch(`${API_URL}?page=${page}`);
        if (!res.ok) {
            return {
                status: "error",
                message: "Failed to fetch books",
            };
        }

        const data = await res.json() as ApiResponse;

        if (data.results.length === 0) {
            return {
                status: "info",
                message: "No books found",
            };
        }

        return {
            status: "success",
            data: data.results,
        };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        return {
            status: "error",
            message: error.message || "An unexpected error occurred",
        };
    }
};