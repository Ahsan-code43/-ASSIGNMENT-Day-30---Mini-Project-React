import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMentorById } from "../services/mentorService.js";

function MentorDetail() {
    const { id } = useParams();

    const [mentor, setMentor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);

        async function fetchMentor() {
            setLoading(true);
            setError("");

            try {
                const data = await getMentorById(id);
                setMentor(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchMentor();
    }, [id]);

    return (
        <section className="rounded-xl bg-[#f7f8fc] px-[18px] py-[30px] md:px-[30px] md:py-10">
            <a
                href="/#tkami"
                className="mb-6 inline-block text-sm font-bold text-[#3056d3]"
            >
                ← Kembali ke Mentor Kami
            </a>

            {loading && (
                <p className="py-10 text-center">
                    Sedang memuat data mentor...
                </p>
            )}

            {error && (
                <p className="py-10 text-center text-red-600">
                    {error}
                </p>
            )}

            {!loading && !error && mentor && (
                <div className="rounded-xl border border-[#dce2ed] bg-white p-6 md:p-8">
                    <div className="flex flex-col items-center gap-6 md:flex-row">
                        <img
                            src={mentor.image}
                            alt={`${mentor.firstName} ${mentor.lastName}`}
                            className="h-40 w-40 rounded-full bg-[#f0f2f8] object-contain"
                        />

                        <div className="text-center md:text-left">
                            <h1 className="mb-2 text-2xl font-bold md:text-3xl">
                                {mentor.firstName} {mentor.lastName}
                            </h1>

                            <p className="text-[#475467]">
                                Mentor LUMOS
                            </p>
                        </div>
                    </div>

                    <div className="my-8 border-b border-[#dce2ed]"></div>

                    <h2 className="mb-6 text-xl font-bold">
                        Informasi Mentor
                    </h2>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <p className="mb-1 text-sm text-[#475467]">
                                Email
                            </p>
                            <p className="break-all font-bold">
                                {mentor.email}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-[#475467]">
                                Nomor Telepon
                            </p>
                            <p className="font-bold">
                                {mentor.phone}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-[#475467]">
                                Universitas
                            </p>
                            <p className="font-bold">
                                {mentor.university}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-[#475467]">
                                Domisili
                            </p>
                            <p className="font-bold">
                                {mentor.address.city}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default MentorDetail;