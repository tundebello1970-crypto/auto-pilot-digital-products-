import Link from 'next/link';
export default function ProductCard({p}){
  return (
    <div style={{border:'1px solid #eee', padding:12, borderRadius:8}}>
      <img src={p.hero_image || '/sample-assets/sample-cover.jpg'} alt={p.title} style={{width:'100%', height:160, objectFit:'cover', borderRadius:6}}/>
      <h3 style={{marginTop:8}}>{p.title}</h3>
      <p style={{fontSize:13}}>{p.short_description}</p>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:8}}>
        <strong>${(p.price_cents/100).toFixed(2)}</strong>
        <Link href={`/product/${p.slug}`}>View</Link>
      </div>
    </div>
  )
}
