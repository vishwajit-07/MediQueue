export default function PatientDashboard() {
  const emergencyNumbers = [
    { label: "Ambulance", number: "108" },
    { label: "Police", number: "100" },
    { label: "Fire", number: "101" },
  ];

  const firstAidData = [
    {
      title: "❤️ CPR (Cardiac Arrest)",
      points: [
        "Call emergency immediately",
        "Check responsiveness",
        "Check breathing for 10 seconds",
        "Place hands center of chest",
        "Push hard & fast (100-120/min)",
        "Depth 2 inches for adults",
        "Allow full recoil",
        "30 compressions : 2 breaths",
        "Use AED if available",
        "Continue until help arrives",
      ],
    },
    {
      title: "🩸 Heavy Bleeding",
      points: [
        "Apply firm direct pressure",
        "Use sterile bandage",
        "Keep pressing 10-15 mins",
        "Elevate injured part",
        "Do not remove embedded object",
        "Watch for shock symptoms",
        "Lay person down",
        "Seek urgent medical help",
      ],
    },
    {
      title: "🔥 Burns",
      points: [
        "Cool with running water 20 mins",
        "Remove tight objects",
        "Do not use ice",
        "Cover with sterile cloth",
        "Do not burst blisters",
        "Seek hospital for large burns",
      ],
    },
    {
      title: "🦴 Fracture",
      points: [
        "Do not move injured area",
        "Immobilize with splint",
        "Apply cold pack",
        "Do not realign bone",
        "Transport carefully",
      ],
    },
    {
      title: "😵 Fainting",
      points: [
        "Lay flat on back",
        "Elevate legs",
        "Loosen tight clothes",
        "Check breathing",
        "Provide fresh air",
      ],
    },
    {
      title: "🍽 Choking",
      points: [
        "Encourage coughing",
        "Give 5 back blows",
        "5 abdominal thrusts",
        "Start CPR if unconscious",
        "Call emergency",
      ],
    },
    {
      title: "⚡ Electric Shock",
      points: [
        "Turn off power source",
        "Do not touch directly",
        "Check breathing",
        "Start CPR if needed",
        "Seek hospital immediately",
      ],
    },
    {
      title: "🐍 Snake Bite",
      points: [
        "Keep victim calm",
        "Immobilize limb",
        "Do not cut wound",
        "Do not suck venom",
        "Rush to hospital",
      ],
    },
    {
      title: "🌡 Heat Stroke",
      points: [
        "Move to cool shaded area",
        "Remove excess clothing",
        "Apply cool wet cloth",
        "Give small sips of water",
        "Call emergency if unconscious",
      ],
    },
    {
      title: "❄️ Hypothermia",
      points: [
        "Move to warm place",
        "Remove wet clothes",
        "Wrap in warm blanket",
        "Give warm drinks if conscious",
        "Seek medical help",
      ],
    },
    {
      title: "🐝 Insect Bite / Sting",
      points: [
        "Remove stinger carefully",
        "Wash with soap and water",
        "Apply cold compress",
        "Avoid scratching",
        "Seek help if allergic reaction",
      ],
    },
    {
      title: "🤢 Food Poisoning",
      points: [
        "Drink plenty of fluids",
        "Rest properly",
        "Avoid solid food initially",
        "Oral rehydration solution",
        "Consult doctor if severe",
      ],
    },
    {
      title: "🫁 Asthma Attack",
      points: [
        "Help sit upright",
        "Use inhaler immediately",
        "Loosen tight clothes",
        "Stay calm",
        "Call emergency if no improvement",
      ],
    },
    {
      title: "💔 Heart Attack",
      points: [
        "Call emergency immediately",
        "Make person sit comfortably",
        "Loosen tight clothing",
        "Give aspirin if advised",
        "Monitor breathing",
      ],
    },
    {
      title: "🧠 Seizure",
      points: [
        "Stay calm",
        "Protect head from injury",
        "Turn person on side",
        "Do not put anything in mouth",
        "Call emergency if lasts >5 mins",
      ],
    },
    {
      title: "🧪 Poisoning",
      points: [
        "Call poison control/emergency",
        "Do not induce vomiting",
        "Check breathing",
        "Identify substance taken",
        "Take container to hospital",
      ],
    },
    {
      title: "👁 Eye Injury",
      points: [
        "Do not rub eye",
        "Rinse with clean water",
        "Do not remove embedded object",
        "Cover lightly",
        "Seek medical care",
      ],
    },
    {
      title: "🦷 Tooth Knocked Out",
      points: [
        "Pick up by crown only",
        "Rinse gently with water",
        "Do not scrub tooth",
        "Place in milk if possible",
        "Visit dentist immediately",
      ],
    },
  ];

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-xl text-center text-blue-900 sm:text-2xl md:text-3xl font-bold mb-6">
          🩺 First Aid Guide
        </h1>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-base sm:text-lg font-semibold text-red-700 mb-2">
            🚨 Emergency Numbers
          </h2>

          {emergencyNumbers.map((item, index) => (
            <p key={index} className="text-sm text-gray-700">
              {item.label}:{" "}
              <span className="font-semibold">{item.number}</span>
            </p>
          ))}

          <p className="text-sm text-gray-700 mt-2">
            Stay calm, give exact location, describe situation clearly.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {firstAidData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border p-4"
            >
              <h3 className="font-semibold text-slate-800 mb-2">
                {item.title}
              </h3>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
