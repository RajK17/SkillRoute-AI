module.exports={
    USER_JWT_SECRET:process.env.USER_JWT_SECRET,
    ADMIN_JWT_SECRET:process.env.ADMIN_JWT_SECRET,
    // Admin signup is disabled unless this is set.
    ADMIN_SIGNUP_CODE:process.env.ADMIN_SIGNUP_CODE,
    // Tried in order; the next one is used when a model is busy, slow or out of free quota.
    // Flash-Lite comes first because the free Flash models are often overloaded.
    AI_MODELS:(process.env.AI_MODEL || "gemini-3.5-flash-lite,gemini-3.1-flash-lite,gemini-3.6-flash").split(",").map((m)=>m.trim()).filter(Boolean)
}
