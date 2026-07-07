"use client";

import { use, useEffect, useState } from 'react';
import { objects } from './../../static/objects';

function Card({ value }: { value: string }) {
    return (
        <div className="card">
            {value}
        </div>
    );
}

function randomizeObjects() {
    const shuffledObjects = [...objects].sort(() => Math.random() - 0.5);
    return shuffledObjects.slice(0, 4);
}

export default function playGame({
    params,
    searchParams
}: {
    params: Promise<{ gameId: string }>;
    searchParams: Promise<{ name?: string }>;
}) {
    const { gameId } = use(params);
    const { name } = use(searchParams);
    const [gameStarted, setGameStarted] = useState(false);
    const [currentPlayer, setCurrentPlayer] = useState(name || "Player 1");
    const [cards, setCards] = useState<string[]>([]);

    function startGame() {
        setGameStarted(true);
    }

    useEffect(() => {
        setCards(randomizeObjects());
    }, []);

    return (
        <>
            <h1>Game: {gameId}</h1>
            <p>Welcome, {name}!</p>

            <button className="go" style={{ visibility: gameStarted ? 'hidden' : 'visible' }} onClick={startGame}>Start Game</button>

            <div className="canvas flex flex-row gap-4"
                style={{ visibility: gameStarted ? 'visible' : 'hidden' }}>
                
                <p>Current player: {currentPlayer}</p>

                <div className="player-info">
                    <p>Player: {name}</p>
                    <Card value={cards[0]} />
                </div>
                <div className="player-info">
                    <p>Player: {name}</p>
                    <Card value={cards[1]} />
                </div>
                <div className="player-info">
                    <p>Player: {name}</p>
                    <Card value={cards[2]} />
                </div>
                <div className="player-info">
                    <p>Player: {name}</p>
                    <Card value={cards[3]} />
                </div>
            </div>
        </>
    );
}