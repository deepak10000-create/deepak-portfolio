const ProfileSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My Profile
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="md:flex">
            {/* Profile Photo Section */}
            <div className="md:w-1/3 bg-gradient-to-br from-blue-600 to-purple-700 p-8 flex flex-col items-center justify-center">
              <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl">
                <div className="w-44 h-44 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-6xl">👤</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Your Name</h3>
              <p className="text-blue-100 mb-4">Full Stack Developer</p>
              <div className="flex space-x-3">
                <a href="https://github.com" className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition">
                  <span className="text-xl">📧</span>
                </a>
                <a href="https://linkedin.com" className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition">
                  <span className="text-xl">💼</span>
                </a>
                <a href="https://twitter.com" className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition">
                  <span className="text-xl">🐦</span>
                </a>
              </div>
            </div>

            {/* Profile Details Section */}
            <div className="md:w-2/3 p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Personal Info */}
                <div>
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="mr-2">👤</span> Personal Information
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Full Name:</span>
                      <span className="text-white">Your Name</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Age:</span>
                      <span className="text-white">25 Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Location:</span>
                      <span className="text-white">Your City, Country</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Languages:</span>
                      <span className="text-white">English, Hindi</span>
                    </div>
                  </div>
                </div>

                {/* Professional Info */}
                <div>
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="mr-2">💼</span> Professional Info
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Experience:</span>
                      <span className="text-white">3+ Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Status:</span>
                      <span className="text-green-400">Available for Work</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Remote:</span>
                      <span className="text-white">Available</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Freelance:</span>
                      <span className="text-white">Available</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio Section */}
              <div className="mt-8">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="mr-2">📝</span> About Me
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  I'm a passionate Full Stack Developer with expertise in modern web technologies. 
                  I love creating beautiful, functional applications that solve real-world problems. 
                  With a strong foundation in both frontend and backend development, I bring ideas to life 
                  through clean code and innovative solutions. Always eager to learn new technologies and 
                  take on challenging projects that push the boundaries of web development.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-400">50+</div>
                  <div className="text-gray-300 text-sm">Projects</div>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-400">30+</div>
                  <div className="text-gray-300 text-sm">Clients</div>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-400">3+</div>
                  <div className="text-gray-300 text-sm">Years Exp</div>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-orange-400">15+</div>
                  <div className="text-gray-300 text-sm">Technologies</div>
                </div>
              </div>

              {/* Download CV Button */}
              <div className="mt-8 text-center">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-200 inline-flex items-center">
                  <span className="mr-2">📄</span>
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
