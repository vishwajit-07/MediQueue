import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CertificateView() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/users/${id}`)
      .then((res) => setDoctor(res.data));
  }, [id]);

  if (!doctor) return <p>Loading...</p>;

  return (
    <>
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-4">
          {doctor.name}'s Certificate
        </h2>

        <iframe
          src={doctor.certificatePath}
          className="w-full h-[600px] border"
          title="Certificate"
        />
      </div>
    </>
  );
}
