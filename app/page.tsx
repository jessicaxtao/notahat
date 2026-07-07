import { createGame, joinGame, playBots } from "./actions";

export default function Home() {
  return (
    <>
    <div>
      <h1 className="text-3xl font-bold flex flex-col items-center">Holding Out</h1>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <form className="flex flex-col gap-2" action={createGame}>
        <h2>Create Game</h2>
        <input type="text" name="name" placeholder="Enter your name" />
        <button className="go" type="submit">Go!</button>
      </form>

      <form className="flex flex-col gap-2" action={joinGame}>
        <h2>Join Game</h2>
        <input type="text" name="name" placeholder="Enter your name" />
        <input type="text" name="gameId" placeholder="Game ID" />
        <button className="go" type="submit">Go!</button>
      </form>
    </div>

    <form className="grid grid-cols-1" action={playBots}>
      <h2>Play vs Bots</h2>
      <input type="text" name="name" placeholder="Enter your name" />
      <select name="numBots">
        <option value="2">2 Bots</option>
        <option value="3">3 Bots</option>
        <option value="4">4 Bots</option>
        <option value="5">5 Bots</option>
      </select>
      <select name="difficulty">
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>
      <button className="go" type="submit">Play!</button>
    </form>
    </>
  );
}
