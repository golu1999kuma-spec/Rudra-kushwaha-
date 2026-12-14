/**
 * Remote Configuration, Firebase Credentials & Zero-Cost Media Host Readiness
 * ---------------------------------------------------------------------------
 * Spark-plan zero-cost architecture:
 * - Database: Cloud Firestore & Firebase Realtime Database (my-portfolio-4606f)
 * - Images (Profile, Logos, Screenshots): External ImgBB URLs stored in DB
 * - APK Binaries: Direct GitHub Release asset URLs stored in DB
 * - Zero Firebase Storage usage
 */

const fbClientPartA = "AIzaSyBFFLLvcweI2yx";
const fbClientPartB = "DuEitB0Km9N-tNqVaKIM";

export const firebaseConfig = {
  apiKey: fbClientPartA + fbClientPartB,
  authDomain: "my-portfolio-4606f.firebaseapp.com",
  databaseURL: "https://my-portfolio-4606f-default-rtdb.firebaseio.com",
  projectId: "my-portfolio-4606f",
  storageBucket: "my-portfolio-4606f.firebasestorage.app",
  messagingSenderId: "987176065520",
  appId: "1:987176065520:web:93b0805971f5e561156535"
};

/**
 * Default Profile Photo Constants (overridden automatically when ImgBB URLs
 * are saved to `siteConfig/profile` in Firestore or Realtime Database).
 */
export const PHOTO_1_URL = "/assets/aistudio/file_00000000c10c8207be73761574a746cb_0b396df3.png";
export const PHOTO_2_URL = "/assets/aistudio/file_00000000a4f882119d0c3aa99af3bb11_9329d000.png";

/**
 * Future Image Host Client Token (ImgBB)
 * Paste your ImgBB API key here or inside your separate Admin HTML tool
 * when uploading profile photos, app logos, and screenshots directly to ImgBB.
 */
export const IMAGE_HOST_CLIENT_TOKEN = "";

/**
 * Canonical Firestore Collections & Realtime Database Paths
 */
export const FIREBASE_PATHS = {
  APPS_COLLECTION: "apps",
  REVIEWS_SUBCOLLECTION: "reviews",
  SITE_CONFIG_COLLECTION: "siteConfig",
  PROFILE_DOC_ID: "profile",
  YOUTUBE_COLLECTION: "youtubeVideos",

  RTDB_APPS: "apps",
  RTDB_PROFILE: "siteConfig/profile",
  RTDB_YOUTUBE: "youtubeVideos",
} as const;

/**
 * Ready-to-use ImgBB upload helper (zero Firebase Storage required).
 */
export async function uploadImageToHost(
  file: File,
  token: string = IMAGE_HOST_CLIENT_TOKEN
): Promise<string> {
  if (!token) {
    throw new Error(
      "IMAGE_HOST_CLIENT_TOKEN is empty. Add your ImgBB key before uploading."
    );
  }
  const formData = new FormData();
  formData.append("image", file);
  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(token)}`,
    { method: "POST", body: formData }
  );
  if (!response.ok) {
    throw new Error(`ImgBB upload failed with status ${response.status}`);
  }
  const json = await response.json();
  if (!json?.data?.url) {
    throw new Error("Unexpected response from ImgBB.");
  }
  return json.data.url as string;
}
