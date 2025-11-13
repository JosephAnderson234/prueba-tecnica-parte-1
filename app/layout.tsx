import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/globals.css";
import { NotificationProvider } from './context/NotificationProvider';
import ReactQueryProvider from './context/ReactQueryProvider';

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "ListerBook",
	description: "Application for browsing books from Project Gutenberg",
};


export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="es">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<ReactQueryProvider>
					<NotificationProvider>
						{children}
					</NotificationProvider>
				</ReactQueryProvider>
			</body>
		</html>
	);
}
