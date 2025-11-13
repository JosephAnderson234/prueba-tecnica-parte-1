import BookList from './components/BookList';
import bgPage from "@/app/assets/bg-page.jpg"

export default function Home() {
	return (
		<div className="flex min-h-screen justify-center bg-zinc-50 font-sans relative">
			<div
				className="absolute inset-0 bg-center bg-cover bg-no-repeat"
				style={{ backgroundImage: `url(${bgPage.src})` }}
				aria-hidden
			/>

			<div className="absolute inset-0 bg-black/50" aria-hidden />
			<BookList />
		</div>
	);
}
