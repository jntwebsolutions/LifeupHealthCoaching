"use client";
import React, { useState } from "react";
import Link from "next/link";
import StandingDesk from "../assests/Standing Desk.webp";
import LimmResistanceBands from "../assests/Limm Resistance Bands.webp";
import YogaMatPremium from "../assests/Yoga Mat - Premium.webp";
import YogaMatRegular from "../assests/Yoga Mat - Regular.webp";
import SuspensionTrainerLifeline from "../assests/Suspension Trainer - Lifeline.webp";
import SuspensionTrainerTRX from "../assests/Suspension Trainer - TRX (premium).webp";
import AdjustableBenchFitnessReality from "../assests/Adjustable bench - Fitness Reality.webp";
import ExerciseBandsLEEKEY from "../assests/Exercise bands - LEEKEY 5pack.webp";
import MinibandsLimm from "../assests/Minibands - Limm 5pack.webp";
import DumbbellsPowerBlockAdjustable from "../assests/Dumbbells Power block adjustable.webp";
import DumbbellsPowerBlockAdjustableDBs from "../assests/Dumbbells, Power block adjustable DBs, 5-50bs.webp";
import SuspensionTrainerWallMount from "../assests/Suspension trainer wall mount.webp";
import FitbitVersa from "../assests/Fitbit Versa 4.webp";
import AppleWatchSeries from "../assests/AppleWatchSeries.webp";
import AppleWatchSE from "../assests/Apple Watch SE.webp";
import BasicSmartwatch from "../assests/Basic Smartwatch.webp";
import MushroomCoffee from "../assests/Mushroom Coffee- Grateful Earth - ind packets.webp";
import JournalMenselfmastery from "../assests/Journal  Men - self-mastery.webp";
import JournalWomen from "../assests/JournalWomen.webp";
import FoodStorageBPAfreeplastic from "../assests/Food Storage - BPA free plastic.webp";
import FoodStorageGlass from "../assests/Food Storage Glass.webp";
import Crockpot from "../assests/Crockpot.webp";
import Crockpot7 from "../assests/Crockpot - 7 Qt.webp";
import Steamer from "../assests/Steamer.webp";
import NutriBulletBlende from "../assests/NutriBullet Blende.webp";
import NinjaBlenderOz from "../assests/Ninja Blender - 72 Oz.webp";
import KnifeSet from "../assests/Knife Set.webp";
import Pots from "../assests/Pots.webp";
import SmallFryingPan from "../assests/SmallFryingPan.webp";
import LargeFryingPan from "../assests/LargeFryingPan.webp";
import FryingPans from "../assests/FryingPans.webp";
import AirFryer from "../assests/Air Fryer.webp";
import MasonJars from "../assests/MasonJars.webp";
import OvernightOatsContainers from "../assests/Overnight Oats Containers 4-Pack.webp";
import SpiceSet from "../assests/SpiceSet.webp";
import MeasuringCupsandSpoons from "../assests/Measuring Cups and Spoons.webp";
import RubberSpatulas from "../assests/Rubber Spatulas.webp";
import TurnerSpatulas from "../assests/Turner Spatulas.webp";
import MeasuringCupsPyrex from "../assests/MeasuringCupsPyrex.webp";
import MixingBowlsSet from "../assests/MixingBowlsSet.webp";
import FilterZeroWater from "../assests/Filter-ZeroWater.webp";
import TraceMineralsWaterAdditive from "../assests/Trace Minerals Water Additive.webp";
import LiquidIV from "../assests/Liquid IV variety pack, individual packets.webp";
import SleepMask from "../assests/Sleep Mask.webp";
import BlackoutCurtains from "../assests/Blackout Curtains.webp";
import SleepMaskSilk from "../assests/Sleep Mask - Silk.webp";
import ShowerSteamers from "../assests/Shower Steamers (organic).webp";
import FineMistEOSprayBottles from "../assests/Fine Mist EO Spray Bottles.webp";
import WhiteNoiseMachine from "../assests/White Noise Machine.webp";
import OrganicCottonSheets from "../assests/Organic Cotton Sheets.webp";
import OrganicBambooSheets from "../assests/Organic Bamboo Sheets.webp";
import OrganifiGoldSuperfoodSupplement from "../assests/Organifi Gold Superfood Supplement.webp";
import Essentialoildiffusser from "../assests/Essential oil diffusser with remote control.webp";
import EssentialOilLavendar from "../assests/Essential Oil  Lavendar.webp";
import EssentialOilSandalwood from "../assests/Essential Oil Sandalwood.webp";
import EssentialOilsSet from "../assests/Essential Oils Set.webp";
import DailyNutritionalSupport from "../assests/Daily Nutritional Support.webp";
import ZenaSuperGreensPowder from "../assests/Zena Super Greens Powder.webp";
import NordicNaturalsFishOil from "../assests/Nordic Naturals Fish Oil.webp";
import Image from "next/image";
import "./style.css";

export default function Page() {
  const allProducts = [
    {
      id: 1,
      name: "Standing Desk",
      category: "Fitness/Wellness",
      desc: "Great for movement & posture",
      img: StandingDesk,
      link: "https://amzn.to/4hKrUf3",
    },
    {
      id: 2,
      name: "Limm Resistance Bands",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: LimmResistanceBands,
      link: "https://amzn.to/3X3sNY0",
    },
    {
      id: 3,
      name: "Yoga Mat - Premium",
      category: "Fitness/Wellness",
      desc: "Great for movement & posture",
      img: YogaMatPremium,
      link: "https://amzn.to/3ELEj3M",
    },
    {
      id: 4,
      name: "Yoga Mat - Regular",
      category: "Fitness/Wellness",
      desc: "Great for movement & posture",
      img: YogaMatRegular,
      link: "https://amzn.to/3X7tP5e",
    },
    {
      id: 5,
      name: "Suspension Trainer - Lifeline",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: SuspensionTrainerLifeline,
      link: "https://amzn.to/3EGDx8n",
    },
    {
      id: 6,
      name: "Suspension Trainer - TRX (premium)",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: SuspensionTrainerTRX,
      link: "https://amzn.to/41kXdap",
    },
    {
      id: 7,
      name: "Adjustable bench - Fitness Reality",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: AdjustableBenchFitnessReality,
      link: "https://amzn.to/3EO71Be",
    },
    {
      id: 8,
      name: "Exercise bands - LEEKEY 5pack",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: ExerciseBandsLEEKEY,
      link: "https://amzn.to/4192noF",
    },
    {
      id: 9,
      name: "Minibands - Limm 5pack",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: MinibandsLimm,
      link: "https://amzn.to/4i7uFXD",
    },
    {
      id: 10,
      name: "Dumbbells Power block adjustable 3-24lbs",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: DumbbellsPowerBlockAdjustable,
      link: "https://amzn.to/4d36tV9",
    },
    {
      id: 11,
      name: "Dumbbells, Power block adjustable DBs, 5-50bs",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: DumbbellsPowerBlockAdjustableDBs,
      link: "https://amzn.to/434LEFH",
    },
    {
      id: 12,
      name: "Suspension trainer wall mount",
      category: "Fitness/Wellness",
      desc: "Easy at-home workouts",
      img: SuspensionTrainerWallMount,
      link: "https://amzn.to/3EPJQGD",
    },
    {
      id: 13,
      name: "Fitbit Versa 4",
      category: "Fitness/Wellness",
      desc: "Track movement and sleep ",
      img: FitbitVersa,
      link: "https://amzn.to/3Xcr1np",
    },
    {
      id: 14,
      name: "Apple Watch - Series 10",
      category: "Fitness/Wellness",
      desc: "Track movement and sleep ",
      img: AppleWatchSeries,
      link: "https://amzn.to/3XEK1eD",
    },
    {
      id: 15,
      name: "Apple Watch SE",
      category: "Fitness/Wellness",
      desc: "Track movement and sleep",
      img: AppleWatchSE,
      link: "https://amzn.to/41vYN9R",
    },
    {
      id: 16,
      name: "Basic Smartwatch - $39",
      category: "Fitness/Wellness",
      desc: "Track movement and sleep",
      img: BasicSmartwatch,
      link: "https://amzn.to/41dMpdd",
    },
    {
      id: 17,
      name: "Mushroom Coffee- Grateful Earth - ind packets ",
      category: "Food/Beverages",
      desc: "Anti-oxidants to Support clarity and focus",
      img: MushroomCoffee,
      link: "https://amzn.to/4hNsjxe",
    },
    {
      id: 18,
      name: "Journal / Men - self-mastery",
      category: "Mental Health/Productivity",
      desc: "Enhances mental health/boosts productivity",
      img: JournalMenselfmastery,
      link: "https://amzn.to/43lzOr9",
    },
    {
      id: 19,
      name: "Journal / Women",
      category: "Mental Health/Productivity",
      desc: "Builds resilience, confidence and optimism",
      img: JournalWomen,
      link: "https://amzn.to/434jZES",
    },
    {
      id: 20,
      name: "Food Storage - BPA free plastic",
      category: "Kitchen Essentials",
      desc: "Great food prep / leftovers storage",
      img: FoodStorageBPAfreeplastic,
      link: "https://amzn.to/3EL1JGF",
    },
    {
      id: 21,
      name: "Food Storage Glass",
      category: "Kitchen Essentials",
      desc: "Great food prep / leftovers storage",
      img: FoodStorageGlass,
      link: "https://amzn.to/3ELnvKg",
    },
    {
      id: 22,
      name: "Crockpot - 2 Qt",
      category: "Kitchen Essentials",
      desc: "Quick and easy food prep",
      img: Crockpot,
      link: "https://amzn.to/4gIT4Sk",
    },
    {
      id: 23,
      name: "Crockpot - 7 Qt",
      category: "Kitchen Essentials",
      desc: "Quick and easy food prep",
      img: Crockpot7,
      link: "https://amzn.to/3X5Xbkp",
    },
    {
      id: 24,
      name: "Steamer",
      category: "Kitchen Essentials",
      desc: "Perfect for low fat cooking",
      img: Steamer,
      link: "https://amzn.to/3FwQySc",
    },
    {
      id: 25,
      name: "NutriBullet Blender",
      category: "Kitchen Essentials",
      desc: "Perfect for ETATTS smoothies",
      img: NutriBulletBlende,
      link: "https://amzn.to/3Qp5Hr2",
    },
    {
      id: 26,
      name: "Ninja Blender - 72 Oz",
      category: "Kitchen Essentials",
      desc: "Perfect for ETATTS smoothies",
      img: NinjaBlenderOz,
      link: "https://amzn.to/4krj7Au",
    },
    {
      id: 27,
      name: "Knife Set",
      category: "Kitchen Essentials",
      desc: "Razor-sharp German engineered",
      img: KnifeSet,
      link: "https://amzn.to/3FwQKko",
    },
    {
      id: 28,
      name: "Pots",
      category: "Kitchen Essentials",
      desc: "Durable non-toxic cooking",
      img: Pots,
      link: "https://amzn.to/4hyDKrJ",
    },
    {
      id: 29,
      name: "Small Frying Pan (Teflon free)",
      category: "Kitchen Essentials",
      desc: "Durable non-toxic cooking",
      img: SmallFryingPan,
      link: "https://amzn.to/41TA0eC",
    },
    {
      id: 30,
      name: "Large Frying Pan (Teflon free)",
      category: "Kitchen Essentials",
      desc: "Durable non-toxic cooking",
      img: LargeFryingPan,
      link: "https://amzn.to/4btvEzm",
    },
    {
      id: 31,
      name: "Frying Pans (Cast Iron)",
      category: "Kitchen Essentials",
      desc: "Durable non-toxic cooking",
      img: FryingPans,
      link: "https://amzn.to/3DtRTJ2",
    },
    {
      id: 32,
      name: "Air Fryer",
      category: "Kitchen Essentials",
      desc: "Perfect for low fat cooking",
      img: AirFryer,
      link: "https://amzn.to/3Ra7aBK",
    },
    {
      id: 33,
      name: "Mason Jars 6-Pack",
      category: "Kitchen Essentials",
      desc: "Breakfast essentials",
      img: MasonJars,
      link: "https://amzn.to/4iLKQds",
    },
    {
      id: 34,
      name: "Overnight Oats Containers 4-Pack",
      category: "Kitchen Essentials",
      desc: "Breakfast essentials",
      img: OvernightOatsContainers,
      link: "https://amzn.to/41wasEk",
    },
    {
      id: 35,
      name: "Spice Set",
      category: "Kitchen Essentials",
      desc: "Spice up cooking",
      img: SpiceSet,
      link: "https://amzn.to/3R8oSp9",
    },
    {
      id: 36,
      name: "Measuring Cups and Spoons",
      category: "Kitchen Essentials",
      desc: "Cooking and bakeware",
      img: MeasuringCupsandSpoons,
      link: "https://amzn.to/43OAZzk",
    },
    {
      id: 37,
      name: "Rubber Spatulas",
      category: "Kitchen Essentials",
      img: RubberSpatulas,
      link: "https://amzn.to/3XV3Xtx",
    },
    {
      id: 38,
      name: "Turner Spatulas",
      category: "Kitchen Essentials",
      img: TurnerSpatulas,
      link: "https://amzn.to/3FwXXAY",
    },
    {
      id: 39,
      name: "Measuring Cups - Pyrex",
      category: "Kitchen Essentials",
      img: MeasuringCupsPyrex,
      link: "https://amzn.to/3Rgz4fj",
    },
    {
      id: 40,
      name: "Mixing Bowls Set",
      category: "Kitchen Essentials",
      img: MixingBowlsSet,
      link: "https://amzn.to/4i7J1I2",
    },
    {
      id: 41,
      name: "Filter - ZeroWater",
      category: "Detox",
      desc: "Remove dangerous toxins",
      img: FilterZeroWater,
      link: "https://amzn.to/3X9hVb5",
    },
    {
      id: 42,
      name: "Trace Minerals Water Additive",
      category: "Hydration",
      desc: "Stay hydrated with electrolyte support",
      img: TraceMineralsWaterAdditive,
      link: "https://amzn.to/3CVk9E1",
    },
    {
      id: 43,
      name: "Liquid IV variety pack, individual packets",
      category: "Hydration",
      desc: "Stay hydrated with electrolyte support",
      img: LiquidIV,
      link: "https://amzn.to/4kFQ8ZY",
    },
    {
      id: 44,
      name: "Sleep Mask",
      category: "Relaxation/Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: SleepMask,
      link: "https://amzn.to/41pWfKo",
    },
    {
      id: 45,
      name: "Blackout Curtains",
      category: "Relaxation/Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: BlackoutCurtains,
      link: "https://amzn.to/3X6gr14",
    },
    {
      id: 46,
      name: "Sleep Mask - Silk",
      category: "Relaxation/Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: SleepMaskSilk,
      link: "https://amzn.to/3EKX4o9",
    },
    {
      id: 47,
      name: "Shower Steamers (organic)",
      category: "Relaxation/Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: ShowerSteamers,
      link: "https://amzn.to/4b92IfC",
    },
    {
      id: 48,
      name: "Fine Mist EO Spray Bottles",
      category: "Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: FineMistEOSprayBottles,
      link: "https://amzn.to/4byZpyM",
    },
    {
      id: 49,
      name: "White Noise Machine",
      category: "Sleep",
      desc: "Promotes deep, restful sleep",
      img: WhiteNoiseMachine,
      link: "https://amzn.to/4iw2NN4",
    },
    {
      id: 50,
      name: "Organic Cotton Sheets",
      category: "Sleep",
      desc: "Promotes deep, restful sleep",
      img: OrganicCottonSheets,
      link: "https://amzn.to/3Y1k491",
    },
    {
      id: 51,
      name: "Organic Bamboo Sheets",
      category: "Sleep",
      desc: "Promotes deep, restful sleep",
      img: OrganicBambooSheets,
      link: "https://amzn.to/3FxQbad",
    },
    {
      id: 52,
      name: "Organifi Gold Superfood Supplement",
      category: "Sleep",
      desc: "Promotes deep, restful sleep",
      img: OrganifiGoldSuperfoodSupplement,
      link: "https://amzn.to/4gZGaiW",
    },
    {
      id: 53,
      name: "Essential oil diffusser with remote control",
      category: "Mood enhancer",
      desc: "Supports mood - energy / focus / relaxation",
      img: Essentialoildiffusser,
      link: "https://amzn.to/3XceL6a",
    },
    {
      id: 54,
      name: "Essential Oil / Lavendar",
      category: "Relaxation/Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: EssentialOilLavendar,
      link: "https://amzn.to/43297HD",
    },
    {
      id: 55,
      name: "Essential Oil / Sandalwood",
      category: "Relaxation/Sleep",
      desc: "Supports deeper sleep and relaxation",
      img: EssentialOilSandalwood,
      link: "https://amzn.to/4iWbtMR",
    },
    {
      id: 56,
      name: "Essential Oils Set",
      category: "Multi-use",
      desc: "Supports clean environment / wellness",
      img: EssentialOilsSet,
      link: "https://amzn.to/4b5KAn8",
    },
    {
      id: 57,
      name: "Daily Nutritional Support Powder",
      category: "Nutritional Supplements",
      desc: "A one-stop-shop to fill the nutritional gaps in your diet.",
      img: DailyNutritionalSupport,
      link: "https://equi.life/products/daily-nutritional-support-shake?irad=909130&irmp=2525095",
    },
    {
      id: 58,
      name: "Zena Organic Super Greens Powder",
      category: "Nutritional Supplements",
      desc: "Organic Supergreens Powder to support overall wellness.",
      img: ZenaSuperGreensPowder,
      link: "https://amzn.to/4n0cUvz",
    },
    {
      id: 60,
      name: "Nordic Naturals Fish Oil",
      category: "Nutritional Supplements",
      desc: "Fish Oil Supplement with EPA & DHA - Promotes Brain & Heart Health",
      img: NordicNaturalsFishOil,
      link: "https://a.co/d/2kaFA2g",
    },
  ];

  const categories = [
    "All",
    "Fitness/Wellness",
    "Food/Beverages",
    "Mental Health/Productivity",
    "Kitchen Essentials",
    "Detox",
    "Hydration",
    "Relaxation/Sleep",
    "Sleep",
    "Mood enhancer",
    "Multi-use",
    "Nutritional Supplements",
  ];
  const [selectedCategories, setSelectedCategories] = useState(["All"]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSelectedCategories(["All"]);
    } else {
      const updated = selectedCategories.includes(category)
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories.filter((c) => c !== "All"), category];

      setSelectedCategories(updated.length ? updated : ["All"]);
    }
  };

  const filteredProducts = allProducts.filter((product) => {
    const matchCategory =
      selectedCategories.includes("All") ||
      selectedCategories.includes(product.category);
    const matchSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <div id="shop" className="page-top-spacing">
        {/* BANNER */}
        <div id="page-banner" className="space bgimg">
          <div className="container">
            <div className="row">
              <h1 className="main-head">LifeUP's Health Shop</h1>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="">Shop</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container" id="filter">
          <div className="row">
            {/* Left Sidebar - Filters */}
            <div className="col-lg-3 col-md-4 left">
              <p className="total-prodoucts">
                Total Products: {filteredProducts.length}
              </p>
              <div className="Filter-by-Category">
                <h5> Categories</h5>
                {/* Total Product Count */}

                {categories.map((category, idx) => (
                  <div className="form-check" key={idx}>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={`cat-${idx}`}
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                    />
                    <label className="form-check-label" htmlFor={`cat-${idx}`}>
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            {/* Center - Product List with Search */}
            <div className="col-lg-9 col-md-8 right">
              {/* Search Bar */}
              <div className="search-filter">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="container">
                <div className="row Products">
                  {/* <h5>Products</h5> */}
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <div className="col-lg-4 col-md-6" key={product.id}>
                        <div className="product">
                          <div className="product-image">
                            <Image
                              src={product.img}
                              alt={product.name}
                              title={product.name}
                              className="img-fluid Reclaim1"
                              id={product.name}
                              unoptimized
                            />
                          </div>
                          <h6>{product.name}</h6>
                          <p className="mb-1">{product.desc}</p>
                          <span className="badge bg-secondary">
                            {product.category}
                          </span>

                          <Link
                            className="common-btn yellowBtn"
                            href={product.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <button> Buy Now</button>
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p>No products match the selected filters.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
