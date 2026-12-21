import FlexCarousel from './FlexCarousel';

// Put your photos in  public/carousel/  and list them here
const ITEMS = [
  { src: '/carousel/one.jpg', alt: 'SCIEnT lab', title: 'The Lab' },
  { src: '/carousel/two.jpg', alt: 'Students prototyping', title: 'Prototyping' },
  { src: '/carousel/three.jpg', alt: 'Workshop session', title: 'Workshops', subtitle: 'NIT Trichy' },
];

export default function FlexCarouselSection() {
  return (
    <section id="gallery" className="flex-carousel-section">
      <div className="flex-carousel-frame">
        <FlexCarousel
          items={ITEMS}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
        />
      </div>
    </section>
  );
}