import os
from google import genai
from pytube import YouTube
from pytube.exceptions import VideoUnavailable, RegexMatchError

# --- Configuration ---
# The script will use the GEMINI_API_KEY from your environment variables
try:
    client = genai.Client()
except Exception as e:
    print("ERROR: Could not initialize Gemini client.")
    print("Please make sure you have set the 'GEMINI_API_KEY' environment variable.")
    print(f"Details: {e}")
    exit()

def get_youtube_transcript(url: str) -> str:
    """
    Fetches the full transcript (caption) of a YouTube video.
    """
    print(f"-> Attempting to get transcript for: {url}")
    try:
        yt = YouTube(url)
        # Attempt to get the English caption track
        caption = yt.captions.get_by_language_code('en')

        if caption:
            # The 'xml_captions' method returns the transcript in a plain text format.
            transcript_text = caption.xml_captions
            # Simple cleanup: remove XML tags.
            import re
            clean_text = re.sub(r'<[^>]+>', '', transcript_text)
            print("-> Successfully retrieved and cleaned transcript.")
            return clean_text
        else:
            print("-> ERROR: English transcript not found for this video.")
            return ""

    except VideoUnavailable:
        print("-> ERROR: Video is unavailable or has restricted access.")
        return ""
    except RegexMatchError:
        print("-> ERROR: Invalid YouTube URL format.")
        return ""
    except Exception as e:
        print(f"-> An unexpected error occurred: {e}")
        return ""


def ask_ai_about_video(transcript: str, question: str):
    """
    Uses the Gemini model to answer a question based on the transcript.
    """
    if not transcript:
        return "Cannot answer: the video transcript could not be retrieved."

    print(f"\n-> Asking Gemini the question: '{question}'")

    # This is the prompt that instructs the AI what to do
    system_prompt = (
        "You are a helpful study assistant. You will be given a transcript from a "
        "YouTube video and a question. Your task is to use ONLY the provided "
        "transcript to answer the student's question clearly and concisely. "
        "If the answer is not in the transcript, state that clearly."
    )

    prompt = (
        f"TRANSCRIPT:\n---\n{transcript[:10000]}\n---\n" # Limit transcript size for a simple example
        f"STUDENT QUESTION: {question}"
    )

    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=[prompt],
            config=genai.types.GenerateContentConfig(
                system_instruction=system_prompt
            )
        )
        return response.text
    except Exception as e:
        return f"Gemini API Error: {e}"

# --- Main Execution ---
if __name__ == "__main__":
    youtube_link = input("Paste your YouTube link here: ")
    user_question = input("Ask a question about the video: ")

    # 1. Get the transcript
    video_transcript = get_youtube_transcript(youtube_link)

    # 2. Ask the AI the question
    ai_answer = ask_ai_about_video(video_transcript, user_question)

    # 3. Display the result
    print("\n" + "="*50)
    print("🤖 AI STUDY ASSISTANT ANSWER")
    print("="*50)
    print(ai_answer)
    print("="*50 + "\n")

    print("NOTE: For a full web app with a GUI, you would need to use a framework like React/Vue/Svelte and a separate backend.")
