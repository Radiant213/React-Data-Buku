import './App.css';

function Header() {
	return (
		<header className='header-container'>
			<div className='title-section'>
				<h1>Data Buku</h1>
				<p>Manajemen Koleksi Perpustakaan</p>
			</div>
		</header>
	);
}

function Databuku(props) {
	return (
		<div className='book-card'>
			<h3>{props.judul}</h3>
			<div className='book-info'>
				<p>
					<span className='label'>Penerbit:</span> {props.penerbit}
				</p>
				<p>
					<span className='label'>Tahun:</span> {props.tahun}
				</p>
			</div>
		</div>
	);
}

function App() {
	return (
		<div className='app-container'>
			<Header />
			<main className='content-grid'>
				<Databuku
					judul='Laskar Pelangi'
					penerbit='Bentang Pustaka'
					tahun='2005'
				/>
				<Databuku judul='Bumi' penerbit='Gramedia' tahun='2014' />
				<Databuku
					judul='Filosofi Kopi'
					penerbit='Truedee Books'
					tahun='2006'
				/>
				<Databuku
					judul='Negeri 5 Menara'
					penerbit='Gramedia'
					tahun='2009'
				/>
			</main>
		</div>
	);
}

export default App;
