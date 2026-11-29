import { useState, useEffect } from "react";
import { getMentors } from "../services/mentorService.js";
import MentorCard from "./MentorCard.jsx";

function MentorSection({ id, title, description }) {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchMentors() {
            try {
                const data = await getMentors();
                setMentors(data.users);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchMentors();
    }, []);

    return (
        <section id={id} className="mt-4 rounded-xl bg-[#f7f8fc] px-[18px] py-[30px] md:mt-6 md:px-[30px] md:py-10">
            <div className="mb-7">
                <h2 className="mb-[14px] text-2xl font-bold md:text-[30px]">
                    {title}
                </h2>

                <p className="text-[15px] leading-[1.8]">
                    {description}
                </p>
            </div>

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

            {!loading && !error && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {mentors.map((mentor) => (
                        <MentorCard key={mentor.id} mentor={mentor} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default MentorSection;