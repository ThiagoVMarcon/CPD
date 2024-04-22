'use client';

import { Button } from "flowbite-react";

export default function Home() {
  
  function handleButtonClick() {
    return alert("Congratulations! You clicked the button!");
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-10 p-24">
      <h1>Hello World!</h1>
      <Button 
        type="button"
        onClick={handleButtonClick}
        className="bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-xl px-10 py-1 transition duration-300">
          Click me!
      </Button>
    </main>
  );
}
