# BSLC: Bidirectional Sign Language Communication

A real-time, **two-way communication system** between **Indian Sign Language (ISL)** users and people who don't understand sign language.

## Abstract

BSLC converts sign language into text or speech, and spoken or written language into sign language shown by a **3D avatar**. It supports live conversion in English, Gujarati and Hindi, making everyday communication faster and more convenient **without depending on a human translator**.

## Supported languages

The converter works both ways in multiple languages:

| Language | Sign to Text/Speech | Text/Speech to Sign |
|:---|:---:|:---:|
| **English** | **True** | **True** |
| **Hindi (हिन्दी)** | **True** | **True** |
| **Gujarati (ગુજરાતી)** | **True** | **True** |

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

`Camera, then Gesture recognition, then Sentence structuring, then Text, then Speech`

**Text/Speech to Sign**

`Text or voice, then Speech-to-text (if spoken), then Text to sign, then 3D avatar`

## User roles

| Feature | Signing user | Hearing user | Admin |
|:---|:---:|:---:|:---:|
| **Communication** | | | |
| Capture signs with camera | **True** | False | False |
| Type or speak messages | False | **True** | False |
| View translations | **True** | **True** | False |
| View 3D avatar | False | **True** | False |
| **History** | | | |
| View and pin history | **True** | **True** | False |
| **Management** | | | |
| Manage user accounts | False | False | **True** |
| Manage signs | False | False | **True** |
| View logs and reports | False | False | **True** |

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

We interviewed teachers and principals, ran a **paper survey** at Mamtamandir and Umang School, and collected **70 online survey responses**. The feedback from the schools was positive.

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
# Bidirectional-Sign-Language-Communication
Bidirectional communication platform for Deaf and Hearing people
