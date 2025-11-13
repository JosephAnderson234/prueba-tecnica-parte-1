"use client";
import { Book } from '@/app/interface/services';
export const BookCard = ({book}: {book:Book}) =>{
    return (
        <div className="border p-4 rounded-lg shadow-md bg-white dark:bg-gray-800">
            <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">{book.title}</h2>
            <p className="text-gray-700 dark:text-gray-300">
                {book.authors[0]?.name || 'Unknown Author'}
            </p>
        </div>
    )
}