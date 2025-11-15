"use client";
import { Book } from '@/app/interface/services';
import { DonwloadIcon } from '../../lib/icons';

export const BookCard = ({ book }: { book: Book }) => {

    const shortTitle = book.title.length > 40 ? book.title.slice(0, 37) + '...' : book.title;

    return (
        <div className="border p-4 rounded-lg shadow-md bg-white dark:bg-gray-800 flex flex-col justify-between">
            <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">{shortTitle}</h2>
            <p className="text-gray-700 dark:text-gray-300">
                {book.authors[0]?.name || 'Unknown Author'}
            </p>
            <div>
                <div className='flex flex-row justify-start gap-2 mt-2 text-gray-400 '>
                    <DonwloadIcon className='w-5' /> {book.download_count}
                </div>
                <div className='text-center font-mono text-blue-400'>
                    {book.copyright ? "Copyrighted" : "Public Domain"}
                </div>
            </div>

        </div>
    )
}