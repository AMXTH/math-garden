import { ART, Art } from '../ui/art';
export default function ArtGallery() {
  return (
    <main className="screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {Object.keys(ART).map((id) => <div key={id} className="card"><Art id={id} /><p className="eyebrow" style={{ textAlign: 'center' }}>{id}</p></div>)}
    </main>
  );
}
