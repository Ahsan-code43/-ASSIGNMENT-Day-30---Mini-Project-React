function Pagination({ currentPage, totalPages, onPageChange, loading }) {
    return (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1 || loading}
                className="rounded-xl bg-[#3056d3] px-5 py-2 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2047c5] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
                Previous
            </button>

            <p className="text-sm font-bold">
                Page {currentPage} of {totalPages}
            </p>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages || loading}
                className="rounded-xl bg-[#3056d3] px-5 py-2 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2047c5] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
                Next
            </button>
        </div>
    );
}

export default Pagination;