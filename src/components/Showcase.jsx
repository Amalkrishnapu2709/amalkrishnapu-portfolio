export default function Showcase() {
  return (
    <section id="showcase" className="py-20 text-center">
      <h3 className="text-4xl font-semibold mb-8 gradient-text">Showcase</h3>
      <div className="grid md:grid-cols-2 gap-8 justify-center">
        <div className="bg-card p-4 rounded-xl border border-gray-700">
          <iframe
            className="rounded-lg w-full h-64"
            src="https://drive.google.com/file/d/1fGQU3gBaszvLVGgnIVyKyqkPQGaHyYEG/preview"
            allow="autoplay"
            allowFullScreen
          ></iframe>
        </div>
        
       <div className="bg-card p-4 rounded-xl border border-gray-700">
          <iframe
            className="rounded-lg w-full h-64"
            src="https://drive.google.com/file/d/1EPJdGgKlzcHCvBCQbFrCn-PcwhnbqTSL/preview"
            allow="autoplay"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
