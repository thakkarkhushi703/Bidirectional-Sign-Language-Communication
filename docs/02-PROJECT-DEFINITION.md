# 2. Project Definition

## 2.1 Problem Statement

People who use Indian Sign Language (ISL) face a communication gap with people who do not understand it. Human interpreters are not always available in everyday situations, and differences between spoken languages add a further barrier.

BSLC (Bidirectional Sign Language Communication) addresses this with real-time, two-way communication. It converts ISL into text or speech, and converts text or speech into ISL shown by a 3D avatar, in English, Gujarati and Hindi.

## 2.2 Objectives

1. Provide secure registration and login for users and administrators, with role-based access.
2. Recognise ISL signs through a camera, without wearable devices, and convert them into text and speech.
3. Convert typed or spoken messages into ISL shown by a 3D avatar.
4. Support live two-way conversation between a signing user and a hearing user.
5. Use natural language processing (NLP) to form grammatically structured sentences from recognised signs.
6. Support English, Gujarati and Hindi in both directions.
7. Let users view and pin their past translations.
8. Let administrators manage user accounts and signs, and view logs and reports.

## 2.3 Scope

**In scope**

- Three user roles: Signing user, Hearing user, Admin
- Sign to text and speech conversion
- Text and speech to sign conversion with a 3D avatar
- Live conversation mode for logged-in users
- English, Gujarati and Hindi
- Translation history with pinning
- Mobile app and web app for end users
- Web app for administrators

**Out of scope**

- Other sign languages, such as American Sign Language (ASL)
- Offline translation
- Translation of recorded videos
- Wearable devices, such as sensor gloves

## 2.4 Assumptions and Constraints

- Users have a device with a camera or microphone and a stable internet connection.
- The signer is clearly visible to the camera in adequate lighting.
- Recognition is limited to the signs and sentences the system supports.
- Live conversation mode requires the user to be logged in.

## 2.5 Deliverables

- The mobile app, web app and admin web app
- The backend API and database
- The trained sign recognition model and its training code
- A 3D avatar with animations for the supported signs
- A GitHub repository containing all source code and this documentation
