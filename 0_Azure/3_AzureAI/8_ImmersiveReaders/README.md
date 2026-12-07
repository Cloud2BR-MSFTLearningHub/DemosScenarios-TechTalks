# Immersive Reader

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

[Immersive Reader](https://learn.microsoft.com/en-us/azure/ai-services/immersive-reader/overview) offers reading tools such as read-aloud, line focus, translation, syllables, and parts-of-speech highlighting. Available features and languages vary; check Microsoft's current documentation.

## Enhancing Reading Comprehension - Immersive readers:

Applications can send selected content to Immersive Reader to help users adjust its presentation. Users can choose the tools that fit their needs. Follow Microsoft's [launch guide](https://learn.microsoft.com/en-us/azure/ai-services/immersive-reader/how-to-launch-immersive-reader) for setup and current SDK usage.

## Multilingual Support - Immersive readers:

Immersive Reader includes translation for supported languages. Check the [language support list](https://learn.microsoft.com/en-us/azure/ai-services/immersive-reader/language-support) rather than assuming every feature supports every language.

## Accessibility - Immersive readers:

For a web integration, acquire a Microsoft Entra access token **on the application backend**, and pass the token and resource subdomain to the browser SDK. Do not place a client secret or resource key in browser code. Use the least-privileged **Cognitive Services Immersive Reader User** role and follow Microsoft's [role-assignment security guidance](https://learn.microsoft.com/en-us/azure/ai-services/immersive-reader/security-how-to-update-role-assignment).

```mermaid
flowchart LR
    Browser[Web application] -->|Authenticated request| Backend[Application backend]
    Backend -->|Acquire Entra token| Entra[Microsoft Entra ID]
    Backend -->|Short-lived token and subdomain| Browser
    Browser -->|Launch SDK with content| Reader[Immersive Reader]
```

Protect the backend endpoint, handle token expiration and errors, and avoid logging tokens or sensitive content. Review privacy requirements for the application and connected services.

## Education - Immersive readers:

Immersive Reader can support inclusive classroom applications, but individual outcomes vary. Test accessibility and language features with intended users. The architecture above is conceptual; it is not a deployed or validated application.
