# Platform integration matrix

| Capability | YouTube | Twitch | Kick |
|---|---|---|---|
| Public live discovery | API-supported, quota-limited | Helix-supported | Validate API endpoint and limits during adapter implementation |
| Channel lookup | API-supported | Helix-supported | Validate API endpoint |
| Viewer snapshots | Availability varies by endpoint | Stream metadata supports live viewer counts | Validate API endpoint |
| Event-driven updates | Notifications/webhooks where supported | EventSub | Events/webhooks where supported |
| OAuth | Google OAuth | Twitch OAuth | Kick OAuth |

This is a planning matrix, not a guarantee of parity. Verify current official API docs,
terms, quotas, scopes, and endpoint behavior before implementing each adapter.
