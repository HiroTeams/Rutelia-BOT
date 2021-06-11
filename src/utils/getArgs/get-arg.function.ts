/**
 *
 * @param content
 * @param range
 */
export function getArg(content: string, range: number): string{
    const splitedContent = content.split(' ');
    return splitedContent[range];
}
