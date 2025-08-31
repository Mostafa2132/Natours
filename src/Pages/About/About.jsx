"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { milestones, teamMembers, values } from "../../../Data/Data";
import { Helmet } from "react-helmet";

export default function About() {
  const [activeTeamMember, setActiveTeamMember] = useState(0);

  return (
    <>
      <Helmet>
        <title>Natours | About Us</title>
        <meta
          name="description"
          content="Learn more about Natours, our mission, and the team behind your adventures."
        />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
        {/* Hero Section */}
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-40 h-40 bg-green-200 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-20 w-32 h-32 bg-blue-200 rounded-full opacity-30 animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 left-1/4 w-28 h-28 bg-yellow-200 rounded-full opacity-25 animate-pulse delay-500"></div>
            <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1500"></div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 mb-6">
                About Us
              </h1>
              <p className="text-2xl md:text-3xl text-gray-700 font-light max-w-3xl mx-auto leading-relaxed">
                We&apos;re not just a tour company – we&apos;re your gateway to
                extraordinary adventures that transform lives and create lasting
                memories
              </p>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex justify-center gap-8 mb-12"
            >
              {["🏔️", "🌊", "🌲", "⭐"].map((emoji, index) => (
                <motion.div
                  key={emoji}
                  initial={{ y: 0 }}
                  animate={{ y: [-15, 15, -15] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="text-4xl"
                >
                  {emoji}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Story Section */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  It all began in 2010 when our founder, Ahmed, stood atop a
                  mountain peak and realized that everyone should experience the
                  transformative power of adventure. What started as a small
                  group of friends exploring local trails has grown into a
                  global community of adventurers.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  We believe that adventure isn&apos;t just about reaching the
                  summit – it&apos;s about the journey, the challenges overcome,
                  and the friendships forged along the way. Every tour we create
                  is designed to push boundaries while ensuring safety and
                  creating unforgettable experiences.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <i className="fas fa-compass text-2xl text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      13+ Years
                    </h3>
                    <p className="text-gray-600">Of adventure excellence</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl p-6 text-white"
                    >
                      <i className="fas fa-mountain text-3xl mb-3"></i>
                      <h3 className="text-xl font-bold mb-2">
                        500+ Adventures
                      </h3>
                      <p className="text-green-100">Successfully completed</p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white"
                    >
                      <i className="fas fa-users text-3xl mb-3"></i>
                      <h3 className="text-xl font-bold mb-2">
                        1000+ Travelers
                      </h3>
                      <p className="text-purple-100">Happy customers</p>
                    </motion.div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl p-6 text-white"
                    >
                      <i className="fas fa-globe text-3xl mb-3"></i>
                      <h3 className="text-xl font-bold mb-2">
                        25+ Destinations
                      </h3>
                      <p className="text-yellow-100">Worldwide coverage</p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white"
                    >
                      <i className="fas fa-award text-3xl mb-3"></i>
                      <h3 className="text-xl font-bold mb-2">15+ Awards</h3>
                      <p className="text-blue-100">Industry recognition</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                These principles guide every decision we make and every
                adventure we create
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-3xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <i className={`${value.icon} text-3xl text-white`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The passionate professionals who make every adventure possible
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => setActiveTeamMember(index)}
                  className={`text-center cursor-pointer transform transition-all duration-300 ${
                    activeTeamMember === index ? "scale-105" : "hover:scale-105"
                  }`}
                >
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto shadow-xl"
                    />
                    {activeTeamMember === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
                      >
                        <i className="fas fa-check text-white text-sm"></i>
                      </motion.div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-green-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <div className="flex justify-center gap-3">
                    {Object.entries(member.social).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-green-500 hover:text-white transition-colors duration-300"
                      >
                        <i className={`fab fa-${platform} text-sm`}></i>
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Team Member Details */}
            <motion.div
              key={activeTeamMember}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-1">
                  <img
                    src={teamMembers[activeTeamMember].image}
                    alt={teamMembers[activeTeamMember].name}
                    className="w-48 h-48 rounded-2xl object-cover mx-auto shadow-xl"
                  />
                </div>
                <div className="lg:col-span-2">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {teamMembers[activeTeamMember].name}
                  </h3>
                  <p className="text-xl text-green-600 font-semibold mb-4">
                    {teamMembers[activeTeamMember].role}
                  </p>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {teamMembers[activeTeamMember].bio}
                  </p>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Areas of Expertise:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {teamMembers[activeTeamMember].expertise.map(
                        (skill, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Key milestones that shaped our company and mission
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-500 to-blue-600"></div>

              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative mb-12 flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-xl">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-green-500 to-blue-600 rounded-full border-4 border-white shadow-lg"></div>

                  {/* Year */}
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pl-8 text-left" : "pr-8 text-right"
                    }`}
                  >
                    <div className="text-4xl font-bold text-gray-300">
                      {milestone.year}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
          <div className="max-w-4xl mx-auto text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Join Our Adventure?
              </h2>
              <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                Become part of our story and create memories that will last a
                lifetime
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/tours"
                  className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
                >
                  <i className="fas fa-compass mr-2"></i>
                  Explore Tours
                </Link>
                <Link
                  to="/experience"
                  className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300"
                >
                  <i className="fas fa-star mr-2"></i>
                  Our Experiences
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
