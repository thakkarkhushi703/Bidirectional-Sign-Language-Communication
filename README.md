# BSLC: Bidirectional Sign Language Communication

A real-time, **two-way communication system** between **Indian Sign Language (ISL)** users and people who don't understand sign language.

## Abstract

BSLC converts sign language into text or speech, and spoken or written language into sign language shown by a **3D avatar**. It supports live conversion in English, Gujarati and Hindi, making everyday communication faster and more convenient **without depending on a human translator**.

## Supported languages

The converter works both ways in multiple languages:

| Language | Sign to Text/Speech | Text/Speech to Sign |
|:---|:---:|:---:|
| **English** | ✔️ | ✔️ |
| **Hindi (हिन्दी)** | ✔️ | ✔️ |
| **Gujarati (ગુજરાતી)** | ✔️ | ✔️ |

## Problem statement

- Sign language users face a communication gap with people who don't know sign language.
- Human interpreters are not always available in everyday situations.
- Language differences add a further barrier.

## Key features

- **Sign to text/speech:** camera-only input, with no wearables.
- **Text/speech to sign:** ISL displayed by a 3D avatar.
- **Live two-way conversation** in real time.
- **Structured output:** NLP forms grammatically structured sentences.
- **Multiple languages:** English, Gujarati and Hindi, both ways.
- **Session history:** view and pin past translations.

## How it works

**Sign to Text/Speech**

`Camera → Gesture recognition → Sentence structuring → Text → Speech`

**Text/Speech to Sign**

`Text or voice → Speech-to-text (if spoken) → Text to sign → 3D avatar`

## User roles

| Feature | Signing user | Hearing user | Admin |
|:---|:---:|:---:|:---:|
| **Communication** | | | |
| Capture signs with camera | ✔️ | | |
| Type or speak messages | | ✔️ | |
| View translations | ✔️ | ✔️ | |
| View 3D avatar | | ✔️ | |
| **History** | | | |
| View and pin history | ✔️ | ✔️ | |
| **Management** | | | |
| Manage user accounts | | | ✔️ |
| Manage signs | | | ✔️ |
| View logs and reports | | | ✔️ |

Users can sign up and log in. **Live real-time mode requires authentication**.

## Platforms

- End-user mobile app
- End-user web app
- Admin web app

## Database design

| Table | Stores |
|---|---|
| `Users` | Name, email, mobile number, password hash, role |
| `History` | Translation mode, phrase, pinned status, time |
| `Signs` | Sign name, meaning, sign language, description, video URL |

## Market research

- **Online survey:** collected **70 responses**.
- **Paper survey:** conducted at Mamtamandir and Umang School.
- **Interviews:** spoke with teachers and principals.
- **Feedback:** the response from the schools was positive.

### Similar solutions

- **Ishaara:** two-way ISL translation in the browser with a 3D avatar.
- **HastaVaani:** offline English text to ISL with a 3D avatar.
- **SignAI India:** real-time ISL recognition from images, video and live camera.
- **SignVaarta:** ISL and speech translation project.

BSLC aims to combine **live two-way conversation, structured NLP output and camera-only input** in one platform.

## Future scope

- Support more sign languages, such as ASL
- Offline translation
- Recognition of more signs and complete sentences
- Translation of recorded videos

## References

- ISLRTC, Government of India: Indian Sign Language Dictionary and video resources
- DEPwD, Government of India: resources on Indian Sign Language
- Joshi, A., Agrawal, S., & Modi, A.: *ISLTranslate: Dataset for Translating Indian Sign Language* (2023)
- Joshi, A. et al.: *iSign: A Benchmark for Indian Sign Language Processing* (2024)
