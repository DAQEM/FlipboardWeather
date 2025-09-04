import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {

    const weatherResponse = await fetch("https://api.open-meteo.com/v1/forecast?latitude=51.4408&longitude=5.4778&hourly=temperature_2m,rain,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code&forecast_days=1")

    const weatherData = await weatherResponse.json();

    return NextResponse.json(weatherData)
}