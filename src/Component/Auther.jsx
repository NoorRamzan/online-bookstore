import React from "react";

// Sample data (replace images with your own if needed)
const authors = [
  {
    name: "David Sang",
    role: "scientist",
    desc: "Ornare suspendisse sed nisi lacus sed viverra. Sed blandit libero volutpat sed. Auctor...",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Dr.karl Disque",
    role: "dietetics",
    desc: "Non quam lacus suspendisse faucibus interdum posuere. Adipiscing vitae proin sagittis nisl rhoncus...",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
  },
  {
    name: "Ellie Thomson",
    role: "ROMANCE WRITER",
    desc: "Interdum velit laoreet id donec ultrices tincidunt. Purus faucibus ornare suspendisse sed. Vitae...",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const FeaturedAuthors = () => {
  return (
    <section className="bg-blue-100 py-16 px-4">
      <div className="text-center mb-12">
        <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
          This Month's
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#2c2c54] mt-2">
          Featured Authors
        </h2>
        <p className="text-gray-500 mt-2">Hand picked by our expert Editors</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {authors.map((author, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            <img
              src={author.image}
              alt={author.name}
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-900">{author.name}</h3>
            <p className="text-sm text-gray-500 uppercase">{author.role}</p>
            <p className="text-sm text-gray-600 mt-3">{author.desc}</p>

            <div className="flex space-x-4 mt-5 text-gray-500">
              <a href="#" className="hover:text-blue-500">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-blue-700">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="hover:text-pink-500">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-black">
                <i className="fab fa-tumblr"></i>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedAuthors;
