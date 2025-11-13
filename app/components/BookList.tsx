"use client";
// tambien se pudo hacer un componente del lado de servidor que haga la petición fetch y mostrar el skeleton mediante el archivo loading.tsx
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBooks } from "../services/books";
import { BookCard } from "./common/Card";
import { useNotification } from "../hooks/useNotification";
import type { Book, ServiceResponse } from "../interface/services";
import { BookListSkeleton } from "./skeletons/Books";

export default function BookList() {
    const queryClient = useQueryClient();
    const { showNotification } = useNotification();
    const [page, setPage] = useState(1);
    const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
    const [groupedBooks, setGroupedBooks] = useState<Book[][]>([]);
    const { data, isLoading, isFetching, isError, error, refetch } = useQuery<ServiceResponse<Book[]>, Error>({
        queryKey: ["books", { page }],
        queryFn: () => getBooks(page),
        keepPreviousData: true,
        staleTime: 1000 * 60,
        refetchOnWindowFocus: false,
        retry: 1,
        onSuccess: (data) => {

            const books = data.data || [];
            const itemsPerGroup = 10;
            const newGroupedBooks: Book[][] = [];
            for (let i = 0; i < books.length; i += itemsPerGroup) {
                newGroupedBooks.push(books.slice(i, i + itemsPerGroup));
            }
            setGroupedBooks(newGroupedBooks);
            setCurrentGroupIndex(0); // Reset al primer grupo cuando se cargan nuevos datos
        }
    });

    useEffect(() => {
        if (!data) return;

        switch (data.status) {
            case "error":
                showNotification({
                    message: data.message || "An error occurred",
                    type: "error",
                    duration: 3000,
                });
                break;

            case "info":
                showNotification({
                    message: data.message || "No books available",
                    type: "info",
                    duration: 2500,
                });
                break;
        }

    }, [data, showNotification]);


    useEffect(() => {
        if (!data?.data?.length) return;

        queryClient.prefetchQuery({
            queryKey: ["books", { page: page + 1 }],
            queryFn: () => getBooks(page + 1),
        });
    }, [page, data, queryClient]);

    const books = data?.data ?? [];

    const handlePrev = () => setPage((p) => Math.max(1, p - 1));
    const handleNext = () => setPage((p) => p + 1);


    if (isError) {
        return (
            <div className="p-4 text-red-600">
                Error: {error.message}
                <button
                    onClick={() => refetch()}
                    className="ml-2 rounded bg-blue-500 px-2 py-1 text-white"
                >
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <div className="m-4 z-21 w-full max-w-6xl ">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <button
                        onClick={handlePrev}
                        disabled={page === 1 || isFetching}
                        className="mr-2 rounded bg-gray-200 px-3 py-1 disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={isFetching}
                        className="rounded bg-gray-200 px-3 py-1 disabled:opacity-50"
                    >
                        Next
                    </button>
                    <div className="mt-4">
                        <button
                            onClick={() => refetch()}
                            disabled={isFetching}
                            className="rounded bg-blue-500 px-3 py-1 text-white disabled:opacity-60"
                        >
                            Volver a cargar
                        </button>
                    </div>
                </div>
                <div className="text-sm text-gray-600">
                    Página {page} {isFetching ? "(actualizando...)" : ""}
                </div>
            </div>

            {isLoading ? (
                <BookListSkeleton/>
            ) : books.length > 0 ? (
                <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 max-w-6xl w-full">
                    {groupedBooks[currentGroupIndex].map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <p>No books to display.</p>
            )}


        </div>
    );
}