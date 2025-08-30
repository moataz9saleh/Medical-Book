import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getDiseaseById } from "../api/diseasesApi.js"; // ✅ use the single disease API
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const ChapterContent = () => {
  const { id: diseaseId } = useParams(); // ✅ this id is actually diseaseId

  const [disease, setDisease] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch a single disease
  const fetchDisease = useCallback(async () => {
    if (!diseaseId) return;

    setLoading(true);
    setError(null);

    try {
      const result = await getDiseaseById(diseaseId);
      console.log("API Response:", result);

      if (!result || result.success === false) {
        throw new Error(result?.error || "Unknown error from API");
      }

      setDisease(result.disease);
    } catch (error) {
      console.error("Failed to fetch disease:", error);
      let errorMessage = "Failed to fetch disease";
      if (error.response?.status === 500) {
        errorMessage = "Server error (500) - Check server logs";
      } else if (error.response?.status === 404) {
        errorMessage = "Disease not found (404)";
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      setError(errorMessage);
      setDisease(null);
    } finally {
      setLoading(false);
    }
  }, [diseaseId]);

  // Initial fetch
  useEffect(() => {
    fetchDisease();
  }, [fetchDisease]);

  // Loading state
  if (loading) {
    return (
      <>
        <Header />
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div>Loading disease...</div>
        </div>
        <Footer />
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Header />
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error: {error}</p>
            <div className="mb-4 text-gray-600">
              <p>Disease ID: {diseaseId}</p>
            </div>
            <div className="space-x-4">
              <button
                onClick={fetchDisease}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Main render
  return (
    <>
      <Header />
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Disease Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-2xl font-semibold text-gray-600 m-0">
            {disease?.name.replace(/:$/, "") || "Disease Reference"}
          </h1>
        </div>

        {/* Content Wrapper */}
        <div className="relative bg-green-50 rounded-xl p-6 mb-6 overflow-x-auto">
          {!disease ? (
            <div className="text-center">
              <p>No disease found.</p>
            </div>
          ) : (
            <div>
              {disease.attributes &&
              Object.keys(disease.attributes).length > 0 ? (
                <table
                  className="w-full mx-8 md:w-4/5 md:mx-8 border-separate min-w-[300px]"
                  style={{ borderSpacing: "0" }}
                >
                  <tbody>
                    {Object.entries(disease.attributes).map(([key, value]) => (
                      <tr
                        key={key}
                        className="odd:bg-slate-200 even:bg-slate-100"
                      >
                        <td className="align-top p-4 md:p-4 border-b border-green-400 bg-transparent font-semibold w-1/5 text-lg md:text-xl last:border-b-0">
                          <div className="text-gray-700 leading-relaxed text-sm md:text-base">
                            {String(value)}
                          </div>
                        </td>
                        <td className="sm:text-justify max-w-xs break-words align-top p-4 md:p-4 border-b border-green-200 w-3/4 text-base md:text-base text-gray-700 bg-transparent last:border-b-0">
                          {key}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center text-gray-600">
                  <p>No additional information available for this disease.</p>
                </div>
              )}

              {disease.images && disease.images.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-3 text-gray-700">
                    Images:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
                    {disease.images.map((image, imgIndex) => (
                      <div
                      key={imgIndex}
                      className="w-full bg-gray-50 flex items-center justify-center p-3 rounded-lg border border-gray-200"
                      >
                  {image.base64 ? (
                  <img
                  src={`data:${image.contentType};base64,${image.base64}`}
                  alt={`${disease.name} - ${imgIndex + 1}`}
                  className="w-full h-40 object-cover rounded-t-2xl"
                  />
                  ) : (
                  <div className="text-gray-500">
                  Image {imgIndex + 1}
                  </div>
                  )}
                  </div>
                  ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ChapterContent;
