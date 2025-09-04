"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const create2dArray = (rows: number, cols: number): boolean[][] => {
    return Array(rows).fill(false).map(() => Array(cols).fill(false));
  };
  const [flipboard, setFlipboard] = useState<boolean[][]>(create2dArray(28, 84));
  const [activeHour, setActiveHour] = useState<number>(0);
  type WeatherData = {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;
    hourly_units: {
      time: string;
      temperature_2m: string;
      rain: string;
      relative_humidity_2m: string;
      wind_speed_10m: string;
      wind_direction_10m: string;
      weather_code: string;
    };
    hourly: {
      time: number[];
      temperature_2m: number[];
      rain: number[];
      relative_humidity_2m: number[];
      wind_speed_10m: number[];
      wind_direction_10m: number[];
      weather_code: number[];
    };
  };
  type FlipIcon = {
    width: number;
    height: number;
    icon: boolean[][];
  }
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const getWeatherCodeIcon = (hourlyIndex: number): FlipIcon => {
    const empty: FlipIcon = {
      width: 15,
      height: 9,
      icon: []
    }
    if (!weatherData) return empty;
    const weatherCode = weatherData.hourly.weather_code[hourlyIndex];

    if (weatherCode == 0) {
      // Clear sky
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, false, false, false, true , true , false, true , false, true , true , false, false, false, false],
          [false, true , false, false, true , true , true , true , true , true , true , false, false, true , false],
          [false, false, true , true , false, true , true , true , true , true , false, true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , false, false],
          [false, false, false, true , true , true , true , true , true , true , true , true , false, false, false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, true , true , true , true , true , true , true , true , true , false, false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , false, true , true , true , true , true , false, true , true , false, false],
          [false, true , false, false, true , true , true , true , true , true , true , false, false, true , false],
          [false, false, false, false, true , true , false, true , false, true , true , false, false, false, false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false]
        ]
      }
    }

    if (weatherCode <= 3) {
      //Mainly Clear
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, false, false, false, true , false, true , false, false, false],
          [false, false, false, false, false, false, false, true , false, true , true , true , false, true , false],
          [false, false, false, false, false, false, false, false, true , false, false, false, true , false, false],
          [false, false, false, false, false, false, false, true , false, false, false, false, false, true , true ],
          [false, false, false, false, false, false, true , true , true , true , false, false, false, true , false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, true , true ],
          [false, false, false, false, true , true , true , true , true , true , true , false, true , false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false]
        ]
      }
    }

    if (weatherCode <= 48) {
      // Fog/Mist
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ]
        ]
      }
    }

    if (weatherCode <= 55) {
      // Light Drizzle
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false]
        ]
      }
    }

    if (weatherCode <= 65) {
      // Light to Moderate Rain
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false]
        ]
      }
    }

    if (weatherCode <= 77) {
      // Light to Heavy Snow
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false]
        ]
      }
    }

    if (weatherCode <= 82) {
      // Light to Heavy Showers
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false]
        ]
      }
    }

    if (weatherCode <= 87) {
      // Light to Heavy Snow Showers
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false]
        ]
      }
    }

    if (weatherCode <= 99) {
      // Thunderstorm
      return {
        width: 15,
        height: 13,
        icon: [
          [false, false, false, false, false, false, true , true , true , true , false, false, false, false, false],
          [false, false, false, false, false, true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , false, false, false, false],
          [false, false, false, false, true , true , true , true , true , true , true , true , true , false, false],
          [false, false, true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [true , true , true , true , true , true , true , true , true , true , true , true , true , true , true ],
          [false, true , true , true , true , true , true , true , true , true , true , true , true , true , false],
          [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false],
          [false, false, false, true , false, false, false, true , false, false, false, true , false, false, false],
          [false, true , false, false, false, true , false, false, false, true , false, false, false, true , false]
        ]
      }
    }

    return empty;
  };

  const getTextIcon = (character: string): FlipIcon => {
    const empty: FlipIcon = {
      width: 0,
      height: 0,
      icon: []
    };

    if (character === '1') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , false, false],
          [true , true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , true , true , false]
        ]
      };
    }

    if (character === '2') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [true , false, true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , true , true , false],
          [true , true , true , true , false]
        ]
      };
    }

    if (character === '3') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [false, true , true , true , false],
          [false, true , true , true , false],
          [false, true , true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false]
        ]
      };
    }

      if (character === '4') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, false, true , true , false],
          [false, false, true , true , false],
          [false, true , true , true , false],
          [false, true , true , false, false],
          [true , true , true , false, false],
          [true , true , false, false, false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false]
        ]
      };
    }

      if (character === '5') {
      return {
        width: 5,
        height: 13,
        icon: [
          [true , true , true , true , false],
          [true , true , true , true , false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , true , false, false],
          [false, true , true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [true , false, true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false]
        ]
      };
    }

      if (character === '6') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , true , false, false],
          [true , true , true , true , false],
          [true , true , false, true , false],
          [true , true , false, true , false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false]
        ]
      };
    }

      if (character === '7') {
      return {
        width: 5,
        height: 13,
        icon: [
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [false, true , true , false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false]
        ]
      };
    }

      if (character === '8') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , false, true , false],
          [true , true , false, true , false],
          [true , true , false, true , false],
          [true , true , true , true , false],
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , false, true , true , false],
          [true , false, true , true , false],
          [true , false, true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false]
        ]
      };
    }

      if (character === '9') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [true , false, true , true , false],
          [true , false, true , true , false],
          [true , true , true , true , false],
          [false, true , true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [false, false, true , true , false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false],
        ]
      };
    }

      if (character === '0') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , false, true , false],
          [true , true , false, true , false],
          [true , true , false, true , false],
          [true , false, false, true , false],
          [true , false, false, true , false],
          [true , false, false, true , false],
          [true , false, true , true , false],
          [true , false, true , true , false],
          [true , false, true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false]
        ]
      };
    }

    if (character === ':') {
      return {
        width: 3,
        height: 13,
        icon: [
          [false, false, false],
          [false, false, false],
          [true , true , false],
          [true , true , false],
          [true , true , false],
          [false, false, false],
          [false, false, false],
          [false, false, false],
          [true , true , false],
          [true , true , false],
          [true , true , false],
          [false, false, false],
          [false, false, false]
        ]
      };
    }

    if (character === '.') {
      return {
        width: 2,
        height: 13,
        icon: [
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [false, false],
          [true, false],
          [false, false]
        ]
      };
    }

    if (character === 'C') {
      return {
        width: 5,
        height: 13,
        icon: [
          [false, true , true , false, false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [true , true , false, true , false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, false, false],
          [true , true , false, true , false],
          [true , true , true , true , false],
          [true , true , true , true , false],
          [false, true , true , false, false]
        ]
      };
    }

    if (character === 'M') {
      return {
        width: 8,
        height: 13,
        icon: [
          [true , true , true , false, true , true , true , false],
          [true , true , true , false, true , true , true , false],
          [true , true , true , true , true , true , true , false],
          [true , true , true , true , true , true , true , false],
          [true , true , false, true , false, true , true , false],
          [true , true , false, true , false, true , true , false],
          [true , true , false, true , false, true , true , false],
          [true , true , false, false, false, true , true , false],
          [true , true , false, false, false, true , true , false],
          [true , true , false, false, false, true , true , false],
          [true , true , false, false, false, true , true , false],
          [true , true , false, false, false, true , true , false],
          [true , true , false, false, false, true , true , false]
        ]
      };
    }

    return empty;
  };

  const applyTemperatureIcon = (flipBoard: boolean[][], hourlyIndex: number): void => {
    if (!weatherData) return;
    const temperature = weatherData.hourly.temperature_2m[hourlyIndex];
    const tempString = temperature.toFixed(1);
    console.log("Temperature String:", tempString);
    let x = 19;
    for (let i = 0; i < tempString.length; i++) {
      const textIcon = getTextIcon(tempString[i]);
      applyFlipIcon(flipBoard, textIcon, x, 0);
      x += textIcon.width;
    }
    const cIcon = getTextIcon('C');
    applyFlipIcon(flipBoard, cIcon, x + 1, 0);
  }

  const applyFlipIcon = (
    flipBoard: boolean[][],
    flipIcon: FlipIcon,
    x: number,
    y: number
  ): void => {
    if (!flipBoard || !Array.isArray(flipBoard) || flipBoard.length === 0 || !Array.isArray(flipBoard[0])) {
      throw new Error("Invalid flipboard: must be a non-empty 2D array");
    }
    console.log("flipIcon:", flipIcon)
    if (!flipIcon || !Array.isArray(flipIcon.icon) || flipIcon.icon.length !== flipIcon.height || 
        flipIcon.icon.some(row => !Array.isArray(row) || row.length !== flipIcon.width)) {
      throw new Error("Invalid flipIcon: icon must be a valid 2D array matching width and height");
    }
    
    // Iterate through the flipIcon's 2D array
    for (let i = 0; i < flipIcon.height; i++) {
      for (let j = 0; j < flipIcon.width; j++) {
        // Check if the position is within flipboard bounds
        if (
          y + i >= 0 &&
          y + i < flipBoard.length &&
          x + j >= 0 &&
          x + j < flipBoard[0].length
        ) {
          // Apply the flipIcon value to the flipboard at the specified position
          flipBoard[y + i][x + j] = flipIcon.icon[i][j];
        }
      }
    }
  };

  const applyTimeIcon = (flipBoard: boolean[][], hourlyIndex: number): void => {
    if (!weatherData) return;

    const timeString = new Date(weatherData.hourly.time[hourlyIndex]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    console.log("Time String:", timeString);
    let x = 61;
    for (let i = 0; i < timeString.length; i++) {
      const textIcon = getTextIcon(timeString[i]);
      applyFlipIcon(flipBoard, textIcon, x, 0);
      x += textIcon.width;
    }
  }

  const applyRainIcon = (flipBoard: boolean[][], hourlyIndex: number): void => {
    if (!weatherData) return;
    const rain = weatherData.hourly.rain[hourlyIndex];
    const rainString = rain.toFixed(1);
    console.log("Rain String:", rainString);
    let x = 1;
    for (let i = 0; i < rainString.length; i++) {
      const textIcon = getTextIcon(rainString[i]);
      applyFlipIcon(flipBoard, textIcon, x, 15);
      x += textIcon.width;
    }
    const mmIcon = getTextIcon('M');
    applyFlipIcon(flipBoard, mmIcon, x + 1, 15);
    const mIcon = getTextIcon('M');
    applyFlipIcon(flipBoard, mIcon, x + mmIcon.width + 2, 15);
  }

  useEffect(() => {
    const fetchWeatherData = async () => {
      const response = await fetch("/api/weather");
      const data = await response.json();
      setWeatherData(data);
    };

    fetchWeatherData();
    const intervalId = setInterval(fetchWeatherData, 60000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (weatherData) {
      const intervalId = setInterval(() => {
        let newHour = (activeHour + 1);
        if (newHour > 23) {
          newHour = 0;
        }
        console.log("Active Hour:", newHour);
        let flipBoard = create2dArray(28, 84);
        applyFlipIcon(flipBoard, getWeatherCodeIcon(newHour), 1, 0);
        //print the temperature to the flipboard
        applyTemperatureIcon(flipBoard, newHour);
        applyTimeIcon(flipBoard, newHour);
        applyRainIcon(flipBoard, newHour);
        setFlipboard(flipBoard);
        setActiveHour(newHour);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [weatherData, activeHour]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-400">
      <div className="grid grid-rows-[repeat(28,12px)] text-[.5rem] gap-[1px]">
        {flipboard.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-[repeat(84,12px)] gap-[1px]">
            {row.map((flipped, colIndex) => (
              <motion.span
                key={colIndex}
                className={`rounded-full size-[12px] ${
                  flipped ? "bg-white" : "bg-black"
                }`}
                animate={{
                  rotateY: flipped ? 180 : 0,
                  backgroundColor: flipped ? "#ffffff" : "#000000",
                }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
);
}
