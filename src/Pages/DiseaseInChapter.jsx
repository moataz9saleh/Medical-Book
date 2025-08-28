import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDiseasesInChapter } from "../api/diseasesApi";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const DiseasesList = () => {
  const { id } = useParams(); // chapterId
  const navigate = useNavigate();
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiseases = async () => {
      setLoading(true);
      const { success, diseases } = await getDiseasesInChapter(id);
      if (success) {
        setDiseases(diseases);
      }
      setLoading(false);
    };
    fetchDiseases();
  }, [id]);

  if (loading) return <p className="text-center mt-6">Loading diseases...</p>;

  return (
    <>
      <Header />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Diseases in Chapter {id}
        </h2>

        {diseases.length === 0 ? (
          <p className="text-center text-gray-600">No diseases found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {diseases.map((disease) => (
              <button
                key={disease._id}
                onClick={() => navigate(`/disease/${disease._id}`)} // ✅ navigate to disease page
                className="bg-[#2D6A4F] text-white py-3 px-5 rounded-2xl shadow hover:bg-green-700 transition"
              >
                {disease.name}
              </button>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default DiseasesList;
