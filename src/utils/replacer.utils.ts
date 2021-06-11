export const replace = (text: string, values: Object) => {
    for (const [key, value] of Object.entries(values)){
        text = text.split(`{${key}}`).join(value)
    }
    return text
}
