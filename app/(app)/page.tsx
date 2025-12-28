import { AnimatedBackground } from "@/components/home/animated-background";
import { Header } from "@/components/home/Header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  BookOpen,
  Code2,
  Rocket,
  Crown,
  CheckCircle2,
  Star,
  Users,
  Trophy,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";
// import { sanityFetch } from "@/sanity/lib/live";
// import { FEATURED_COURSES_QUERY, STATS_QUERY } from "@/sanity/lib/queries";
import { currentUser } from "@clerk/nextjs/server";
import { sanityFetch } from "@/sanity/lib/live";
import { FEATURED_COURSES_QUERY, STATS_QUERY } from "@/sanity/lib/queries";
import { CourseCard } from "@/components/courses";

export default async function HomePage() {
  const [{ data: courses }, { data: stats }, user] = await Promise.all([
    sanityFetch({ query: FEATURED_COURSES_QUERY }),
    sanityFetch({ query: STATS_QUERY }),
    currentUser(),
  ]);

  const isSignedIn = !!user;
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      {/* navigation bar */}
      {/* Header */}
      <Header />
      {/* hero section */}
      {/* Hero Section */}
      <main className="relative z-10">
        <section className="px-6 lg:px-12 pt-16 pb-24 max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-8 animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <Sparkles className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">
                Learn to code with real-world projects
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[0.95] mb-8 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <span className="block text-white">Master coding</span>
              <span className="block bg-linear-to-r from-red-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                the modern way
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              Join Somdelie&apos;s Academy and learn from expertly crafted
              courses, modules, and hands-on lessons. From free fundamentals to{" "}
              <span className="text-orange-400">Pro exclusives</span> and{" "}
              <span className="text-amber-400">Ultra gems</span>.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              {isSignedIn ? (
                <>
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      className="bg-linear-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white border-0 shadow-xl shadow-red-600/30 px-8 h-12 text-base font-semibold"
                    >
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Go to Dashboard
                    </Button>
                  </Link>
                  <Link href="/dashboard/courses">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-zinc-700 bg-white/5 text-white px-8 h-12 text-base hover:bg-white/10 hover:text-white"
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      My Courses
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/pricing">
                    <Button
                      size="lg"
                      className="bg-linear-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white border-0 shadow-xl shadow-red-600/30 px-8 h-12 text-base font-semibold"
                    >
                      <Play className="w-4 h-4 mr-2 fill-white" />
                      Start Learning Free
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-zinc-700 bg-white/5 text-white px-8 h-12 text-base hover:bg-white/10 hover:text-white"
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Browse Courses
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div
              className="mt-16 grid grid-cols-3 gap-8 md:gap-16 animate-fade-in"
              style={{ animationDelay: "0.5s" }}
            >
              {[
                {
                  value: stats?.courseCount ?? 0,
                  label: "Courses",
                  icon: BookOpen,
                },
                {
                  value: stats?.lessonCount ?? 0,
                  label: "Lessons",
                  icon: Play,
                },
                { value: "10K+", label: "Students", icon: Users },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-4 h-4 text-red-400" />
                    <span className="text-2xl md:text-3xl font-bold text-white">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-sm text-zinc-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tiers Preview */}
        <section className="px-6 lg:px-12 py-20 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                tier: "Free",
                icon: Rocket,
                color: "emerald",
                gradient: "from-emerald-500 to-teal-600",
                bgGlow: "bg-emerald-500/10",
                borderColor: "border-emerald-500/20",
                description: "Start your journey with foundational courses",
                features: [
                  "Core fundamentals",
                  "Community access",
                  "Basic projects",
                ],
              },
              {
                tier: "Pro",
                icon: Crown,
                color: "red",
                gradient: "from-red-500 to-orange-600",
                bgGlow: "bg-red-500/10",
                borderColor: "border-red-500/30",
                description: "Level up with advanced, production-ready content",
                features: [
                  "All Free content",
                  "Advanced courses",
                  "Priority support",
                  "Certificates",
                ],
                popular: true,
              },
              {
                tier: "Ultra",
                icon: Trophy,
                color: "amber",
                gradient: "from-amber-400 to-orange-600",
                bgGlow: "bg-amber-500/10",
                borderColor: "border-amber-500/20",
                description:
                  "Unlock the real gems - AI tutor & exclusive content",
                features: [
                  "Everything in Pro",
                  "AI Learning Assistant",
                  "Exclusive content",
                  "1-on-1 sessions",
                ],
              },
            ].map((plan) => (
              <div
                key={plan.tier}
                className={`relative p-8 rounded ${plan.bgGlow} border ${
                  plan.borderColor
                } ${
                  plan.popular ? "ring-2 ring-red-500/50" : ""
                } transition-all duration-300 hover:scale-[1.02]`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-linear-to-r from-red-500 to-orange-500 text-xs font-semibold">
                    Most Popular
                  </div>
                )}
                <div
                  className={`w-12 h-12 rounded bg-linear-to-br ${plan.gradient} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <plan.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.tier}</h3>
                <p className="text-zinc-400 text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-zinc-300"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          plan.color === "emerald"
                            ? "text-emerald-400"
                            : plan.color === "red"
                              ? "text-red-400"
                              : "text-amber-400"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Courses */}
        <section id="courses" className="px-6 lg:px-12 py-20 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Courses built for{" "}
              <span className="bg-linear-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                real results
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Each course is packed with modules and lessons designed to take
              you from zero to job-ready.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.slug!.current!}
                slug={{ current: course.slug!.current! }}
                title={course.title}
                description={course.description}
                tier={course.tier}
                thumbnail={course.thumbnail}
                moduleCount={course.moduleCount}
                lessonCount={course.lessonCount}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="border-zinc-700 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                View All Courses
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="testimonials"
          className="px-6 lg:px-12 py-20 max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Students{" "}
              <span className="bg-linear-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                love it
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Alex Chen",
                role: "Junior Developer",
                content:
                  "Somdelie's teaching style is incredible. I went from knowing nothing to landing my first dev job in 6 months!",
                avatar: "🧑‍💻",
              },
              {
                name: "Sarah Miller",
                role: "Freelancer",
                content:
                  "The Ultra tier is worth every penny. The exclusive content and 1-on-1 sessions transformed my career.",
                avatar: "👩‍💼",
              },
              {
                name: "James Wilson",
                role: "CS Student",
                content:
                  "Best investment I've made. The Pro courses filled gaps my university courses never covered.",
                avatar: "🎓",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-6 rounded bg-zinc-900/30 border border-zinc-800"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={`star-${testimonial.name}-${i}`}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 lg:px-12 py-20 max-w-7xl mx-auto">
          <div className="relative rounded bg-linear-to-br from-red-600/20 via-orange-600/10 to-amber-600/20 border border-white/10 p-12 md:p-20 text-center overflow-hidden">
            {/* Animated gradient border */}
            <div className="absolute inset-0 rounded bg-linear-to-r from-red-500/20 via-orange-500/20 to-amber-500/20 blur-xl" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded bg-linear-to-br from-red-500 to-orange-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/30">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to level up your skills?
              </h2>
              <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10">
                Start with free courses or unlock everything with Pro and Ultra.
                Your coding journey begins now.
              </p>
              <Link href="/pricing">
                <Button
                  size="lg"
                  className="bg-linear-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white border-0 shadow-xl shadow-red-600/30 px-10 h-14 text-lg font-semibold"
                >
                  View Pricing
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 lg:px-12 py-12 border-t border-zinc-800/50 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-red-500 to-orange-600 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">Somdelie&apos;s Academy</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-zinc-500">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
            <p className="text-sm text-zinc-600">
              © 2025 Somdelie&apos;s Academy. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
