import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Bird } from "lucide-react";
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

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6f7f2] via-[#f0fdf9] to-[#e6f7f2] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#a7d7c9] border-t-[#045b42] mx-auto mb-4"></div>
        <p className="text-[#045b42] text-lg font-medium">Loading diseases...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6f7f2] via-[#f0fdf9] to-[#e6f7f2]">
      <Header />
      <div className="px-6 py-8 max-w-7xl mx-auto">
        {/* Enhanced Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-[#045b42] to-[#067a58] bg-clip-text text-transparent">
            Diseases in {diseases[0]?.chapter?.title || "Chapter"}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#045b42] to-[#067a58] mx-auto rounded-full"></div>
          <p className="text-[#045b42] mt-4 text-lg font-medium">
            {diseases.length} {diseases.length === 1 ? 'disease' : 'diseases'} available
          </p>
        </div>

        {diseases.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-xl text-gray-500 font-medium">No diseases found in this chapter</p>
            <p className="text-gray-400 mt-2">Please try selecting a different chapter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {diseases.map((disease, index) => (
              <button
                key={disease._id}
                onClick={() => navigate(`/disease/${disease._id}`)}
                className="group relative bg-white hover:bg-[#045b42] 
                         text-[#045b42] hover:text-white py-6 px-6 rounded-2xl shadow-lg hover:shadow-2xl 
                         transition-all duration-300 transform hover:scale-105 border border-[#a7d7c9] 
                         hover:border-transparent backdrop-blur-sm overflow-hidden"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#e6f7f2]/50 to-transparent group-hover:from-transparent transition-all duration-300"></div>
                
                {/* Bird Icon */}
                <div className="relative flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#e6f7f2] to-[#f0fdf9] group-hover:from-white/20 group-hover:to-white/10 rounded-full flex items-center justify-center transition-all duration-300">
                    <Bird className="w-6 h-6 text-[#045b42] group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Disease Name */}
                <div className="relative">
                  <h3 className="font-semibold text-lg leading-tight text-center group-hover:text-white transition-colors duration-300">
                    {disease.name.replace(/:$/, "")}
                  </h3>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#045b42]/0 to-[#067a58]/0 group-hover:from-[#045b42]/10 group-hover:to-[#067a58]/10 rounded-2xl transition-all duration-300"></div>
                
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-1 bg-gradient-to-r from-[#045b42] to-[#067a58] rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </button>
            ))}
          </div>
        )}

        {/* Bottom Statistics */}
        {diseases.length > 0 && (
          <div className="mt-12 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-white/70 backdrop-blur-sm rounded-full shadow-lg border border-[#a7d7c9]">
              <svg className="w-5 h-5 text-[#045b42] mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span className="text-[#045b42] font-medium">
                Browse through {diseases.length} available diseases
              </span>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default DiseasesList;
