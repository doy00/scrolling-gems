import ScrollImage from "@/components/ScrollImage";

export default function Home() {
  const images = [
    { src: "/assets/1.png", alt: "Image 1" },
    { src: "/assets/2.png", alt: "Image 2" },
    { src: "/assets/3.png", alt: "Image 3" },
    { src: "/assets/4.png", alt: "Image 4" },
    { src: "/assets/5.png", alt: "Image 5" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          GSAP Scroll Animations
        </h1>
        <p className="text-lg text-gray-600">
          Scroll down to see images fade in and move up
        </p>
      </header>
      
      <main className="container mx-auto px-4 pb-40">
        <div className="space-y-20">
          {images.map((image, index) => (
            <ScrollImage
              key={index}
              src={image.src}
              alt={image.alt}
              index={index}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
