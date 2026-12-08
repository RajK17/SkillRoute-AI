import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <img
        src="/images/hero.jpg"
        alt="People learning together around a table with laptops"
        className="mb-8 aspect-[21/9] w-full rounded-xl object-cover"
      />
      <h1 className="mb-8 text-3xl font-semibold">Welcome to Skillroute</h1>

      <div className="mb-4 rounded-xl border border-gray-200 p-6 text-left">
        <h2 className="mb-2 text-sm font-semibold text-gray-500">What's new</h2>
        <p className="text-sm text-gray-700">
          Get a personalized, AI-generated roadmap to your next career goal.
        </p>
        <Link
          to="/onboarding/path"
          className="mt-4 inline-block rounded-full border border-gray-300 px-4 py-1 text-sm"
        >
          Build my roadmap
        </Link>
      </div>

      <div className="rounded-xl border border-gray-200 p-6 text-left">
        <h2 className="mb-2 text-sm font-semibold text-gray-500">About us</h2>
        <p className="text-sm text-gray-700">
          Skillroute helps you go from where you are to where you want to be,
          with courses, skill-gap analysis, and a week-by-week learning plan.
        </p>
      </div>
    </div>
  );
}
