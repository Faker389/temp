
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Pobierz kociołki</h1>
        <a className="bg-blue-500 text-white px-4 py-2 rounded-md" href="https://firebasestorage.googleapis.com/v0/b/vapeme-61377.firebasestorage.app/o/MyApp-Setup.exe?alt=media&token=6ee85f15-3ee3-4afb-b90f-a82e2ff5842b">Pobierz</a>
      </div>
    </div>
  );
}
