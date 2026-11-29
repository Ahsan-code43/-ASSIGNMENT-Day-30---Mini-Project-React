function MentorCard({ mentor }) {
    const { firstName, lastName, image } = mentor;

    return (
        <div className="rounded-xl border border-[#dce2ed] bg-white p-6 text-center transition-all duration-200 hover:-translate-y-1">
            <img
                src={image}
                alt={`${firstName} ${lastName}`}
                className="mx-auto mb-4 h-28 w-28 rounded-full bg-[#f0f2f8] object-contain"
            />

            <h3 className="mb-2 text-lg font-bold">
                {firstName} {lastName}
            </h3>

            <p className="text-sm text-[#475467]">
                Mentor LUMOS
            </p>
        </div>
    );
}

export default MentorCard;