# 10. UML Diagrams

This section contains the class, use case, and activity diagrams for BSLC.

## 10.1 Class Diagram

![BSLC class diagram](diagrams/class-diagram.png)

The class diagram shows the main classes of the system, their attributes and operations, and how they are related.

### 10.1.1 Classes

| Class | Responsibility |
|---|---|
| `User` | Common account details, registration, login, and logout |
| `SigningUser` | Captures gestures, views the avatar output, and views history |
| `HearingUser` | Enters text or speech, records voice, and views translated text and history |
| `Admin` | Manages users, signs, logs, and reports |
| `Session` | A live session with its language, start time, and end time |
| `TranslationEngine` | Recognizes signs, structures sentences, and converts between speech and text |
| `TranslationLog` | The direction, input, and output of a translation |
| `History` | A user's saved phrases, which can be pinned |
| `Sign` | A word in a sign language and its animation |

### 10.1.2 Relationships

- **Inheritance:** `SigningUser`, `HearingUser`, and `Admin` extend `User`.
- **History:** one `User` has zero or more `History` entries.
- **Sessions:** one `SigningUser` starts zero or more `Session`s.
- **Translation:** `SigningUser`, `HearingUser`, and `Session` use the `TranslationEngine`.
- **Logs:** one `HearingUser` views zero or more `TranslationLog`s.
- **Signs:** one `Admin` manages zero or more `Sign`s.

## 10.2 Use Case Diagrams

### 10.2.1 Signing User and Hearing User

![Use case diagram for signing and hearing users](diagrams/use-case-users.png)

The system has three actors: **Signing user**, **Hearing user**, and **Admin**. This diagram shows the first two.

| **ID** | **Use case** | **Actor** | **Description** |
|---|---|---|---|
| UC1 | Sign up | Signing user, Hearing user | Create an account |
| UC2 | Log in | Signing user, Hearing user | Access the account |
| UC3 | Capture and recognize signs | Signing user | Capture sign gestures by camera and recognize them |
| UC4 | View 3D avatar | Signing user | Watch text or speech shown as signs |
| UC5 | Input text or speech statement | Hearing user | Type or speak a message |
| UC6 | View translated text | Hearing user | Read the translation of signs |
| UC7 | View session history | Signing user, Hearing user | See earlier sessions |
| UC8 | Enable live real-time translation | Signing user, Hearing user | Start live two-way translation |
| UC9 | Authenticate user | Included by UC8 | Verify the user before live translation starts |

### 10.2.2 Admin

![Use case diagram for the admin](diagrams/use-case-admin.jpeg)

| **ID** | **Use case** | **Description** |
|---|---|---|
| UC10 | Log in | Access the admin account |
| UC11 | Manage user accounts | Maintain the accounts of users |
| UC12 | Manage translation logs | Maintain records of translations |
| UC13 | Manage signs | Maintain signs and their animations |
| UC14 | Manage reports | Maintain system reports |

## 10.3 Activity Diagram

![BSLC activity diagram](diagrams/activity-diagram.png)

The activity diagram shows the flow of a live session from sign-up or login to logout.

### 10.3.1 Flow of a Live Session

1. A new user signs up and then logs in. An existing user logs in directly.
2. If the credentials are invalid, the user tries again. Otherwise, a live session starts.
3. The flow forks into two parallel paths:
   - **Sign to speech/text:** the gesture is captured by camera, translated, and displayed as text or played as speech.
   - **Speech/text to sign:** the input is captured, converted to text, and shown as signs by a 3D avatar.
4. The two paths join, and the user chooses whether to continue the session.
5. If not, the session ends, the transcript is saved, and the user logs out.
