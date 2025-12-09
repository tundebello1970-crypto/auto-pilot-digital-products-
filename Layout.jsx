import Link from 'next/link';
export default function Layout({ children }) {
  return (
    <div style={{fontFamily:'system-ui, sans-serif', maxWidth:900, margin:'0 auto', padding:20}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24}}>
        <Link href='/'><h1>Moonlight & Bible Stories</h1></Link>
        <nav>
          <Link href='/category/moonlight-stories' style={{marginRight:12}}>Moonlight</Link>
          <Link href='/category/bible-stories' style={{marginRight:12}}>Bible</Link>
          <Link href='/category/courses'>Courses</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer style={{marginTop:40, fontSize:13, color:'#666'}}>© {new Date().getFullYear()} Your Brand</footer>
    </div>
  );
}
