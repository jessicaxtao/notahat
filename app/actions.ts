"use server";
import { redirect } from "next/navigation";
import { gameNames }  from "./static/gameNames";

export async function createGame(formData: FormData) {
    const gameId = gameNames[Math.floor(Math.random() * gameNames.length)] + Math.floor(Math.random() * 10000);

    redirect(`/game/${gameId}?name=${formData.get("name")}`);
}

export async function joinGame(formData: FormData) {
    const gameId = formData.get("gameId") as string;

    redirect(`/game/${gameId}?name=${formData.get("name")}`);
}

export async function playBots(formData: FormData) {
    const gameId = gameNames[Math.floor(Math.random() * gameNames.length)] + Math.floor(Math.random() * 10000);

    redirect(`/game/${gameId}?name=${formData.get("name")}`);
}
