"use client";
import { useEffect, useMemo, useState } from "react";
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

    const { data, isLoading, isFetching, isError, error, refetch } =
        useQuery<ServiceResponse<Book[]>, Error>({
            queryKey: ["books", { page }],
            queryFn: () => getBooks(page),
            keepPreviousData: true,
            staleTime: 1000 * 60,
            refetchOnWindowFocus: false,
            retry: 1,
            onSuccess: () => {
                setCurrentGroupIndex(0);
            },
        });

    const books = useMemo(() => data?.data ?? [], [data?.data]);

    const groupedBooks = useMemo(() => {
        const itemsPerGroup = 10;
        const groups: Book[][] = [];
        for (let i = 0; i < books.length; i += itemsPerGroup) {
            groups.push(books.slice(i, i + itemsPerGroup));
        }
        return groups;
    }, [books]);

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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);

    // Prefetch de la siguiente página
    useEffect(() => {
        if (!books.length) return;

        queryClient.prefetchQuery({
            queryKey: ["books", { page: page + 1 }],
            queryFn: () => getBooks(page + 1),
        });
    }, [page, books.length, queryClient]);

    const handlePrev = () => {
        setPage((p) => {
            const newPage = Math.max(1, p - 1);
            // reset del grupo cuando cambio de página
            setCurrentGroupIndex(0);
            return newPage;
        });
    };

    const handleNext = () => {
        setPage((p) => {
            const newPage = p + 1;
            setCurrentGroupIndex(0);
            return newPage;
        });
    };

    const handlePrevGroup = () => {
        setCurrentGroupIndex((idx) => Math.max(0, idx - 1));
    };
    const handleNextGroup = () => {
        setCurrentGroupIndex((idx) => Math.min(groupedBooks.length - 1, idx + 1));
    };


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

    const hasGroups = groupedBooks.length > 0;
    const currentGroup = hasGroups ? groupedBooks[currentGroupIndex] : [];

    return (
        <div className="m-4 z-21 w-full max-w-6xl">
            <div className="mb-4 flex flex-col gap-4 items-center justify-between">
                <div className="flex items-center gap-5">
                    <button
                        onClick={handlePrev}
                        disabled={page === 1 || isFetching}
                        className="mr-2 rounded bg-gray-200 px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        Atrás
                    </button>
                    <div className="rounded bg-gray-400 px-3 py-1">
                        Página: {page}
                    </div>
                    <button
                        onClick={handleNext}
                        disabled={isFetching}
                        className="rounded bg-gray-200 px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        Siguiente
                    </button>
                </div>
                <div className="flex items-center gap-5">
                    <button
                        onClick={handlePrevGroup}
                        disabled={currentGroupIndex === 0 || isFetching}
                        className="mr-2 rounded bg-gray-200 px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        Grupo Anterior
                    </button>
                    <div className="rounded bg-gray-400 px-3 py-1">
                        Grupo: {currentGroupIndex + 1} / {groupedBooks.length}
                    </div>
                    <button
                        onClick={handleNextGroup}
                        disabled={currentGroupIndex >= groupedBooks.length - 1 || isFetching}
                        className="rounded bg-gray-200 px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        Siguiente Grupo
                    </button>
                </div>
                <div>
                        <button
                            onClick={() => refetch()}
                            disabled={isFetching}
                            className="rounded bg-blue-500 px-3 py-1 text-white disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {isFetching ? "Cargando..." : "Volver a cargar"}
                        </button>
                </div>
            </div>

            {isLoading || isFetching ? (
                <BookListSkeleton />
            ) : hasGroups ? (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 max-w-6xl w-full">
                    {currentGroup.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <p>No books to display.</p>
            )}
        </div>
    );
}
