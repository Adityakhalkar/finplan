import React from 'react';

export default function Dashboard() {
  const user = {
    name: "Yatesh Ahire",
    email: "yatesh@example.com",
    avatar: "https://media.licdn.com/dms/image/v2/D4D03AQEkN-H1AfLpCw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1718252234185?e=1759968000&v=beta&t=PhDFXjWve7EMtAKpCr6wxz1oxEI-Wwit_k824a4UY6w",
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-800">Dashboard</h1>
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full" />
          <div className="text-sm text-slate-700">{user.name}</div>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card title="Profile" description="View and edit your personal info" />
        <Card title="Goals" description="Track financial goals and progress" />
        <Card title="Risk Score" description="Review your current risk profile" />
      </section>
    </div>
  );
}

function Card({ title, description }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <h2 className="text-sm font-medium text-slate-800 mb-1">{title}</h2>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
  );
}