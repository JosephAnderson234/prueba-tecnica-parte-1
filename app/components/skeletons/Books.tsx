export const BookListSkeleton = () => {
    return (
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 max-w-6xl">
            {Array.from({ length: 10 }).map((_, index) => (
                <div
                    key={index}
                    className="border p-4 rounded-lg shadow-md bg-gray-800 animate-pulse w-full"
                >
                    <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/4"></div>
                </div>
            ))}
        </div>
    );
}