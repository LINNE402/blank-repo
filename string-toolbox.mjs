export function capitalise(string) {
    return string
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

export function truncate(string, length) {
    if (string.length <= length) {
        return string;
    }

    return string.slice(0, length) + '...';
}

export function camelCase(string) {
    const words = string.toLowerCase().split(' ');

    return words[0] + words
        .slice(1)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
}

export function reverse(string) {
    return string.split('').reverse().join('');
}

export function isPalindrome(string) {
    const reversed = string.split('').reverse().join('');
    return string === reversed;
}