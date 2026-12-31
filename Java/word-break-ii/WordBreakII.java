import java.util.*;

public class WordBreakII {

    static List<String> wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict);
        int maxLen = 0;
        for (String w : words) {
            maxLen = Math.max(maxLen, w.length());
        }
        int n = s.length();
        boolean[] reachable = new boolean[n + 1];
        reachable[n] = true;
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i + 1; j <= Math.min(n, i + maxLen); j++) {
                if (reachable[j] && words.contains(s.substring(i, j))) {
                    reachable[i] = true;
                    break;
                }
            }
        }
        if (!reachable[0]) {
            return new ArrayList<>();
        }
        Map<Integer, List<String>> memo = new HashMap<>();
        return solve(s, 0, words, maxLen, reachable, memo);
    }

    static List<String> solve(String s, int start, Set<String> words, int maxLen, boolean[] reachable, Map<Integer, List<String>> memo) {
        if (memo.containsKey(start)) {
            return memo.get(start);
        }
        List<String> result = new ArrayList<>();
        if (start == s.length()) {
            result.add("");
            return result;
        }
        int limit = Math.min(s.length(), start + maxLen);
        for (int end = start + 1; end <= limit; end++) {
            if (!reachable[end]) {
                continue;
            }
            String piece = s.substring(start, end);
            if (!words.contains(piece)) {
                continue;
            }
            for (String rest : solve(s, end, words, maxLen, reachable, memo)) {
                result.add(rest.isEmpty() ? piece : piece + " " + rest);
            }
        }
        memo.put(start, result);
        return result;
    }

    public static void main(String[] args) {
        System.out.println(wordBreak("catsanddog", Arrays.asList("cat", "cats", "and", "sand", "dog")));
        System.out.println(wordBreak("pineapplepenapple", Arrays.asList("apple", "pen", "applepen", "pine", "pineapple")));
        System.out.println(wordBreak("catsandog", Arrays.asList("cats", "dog", "sand", "and", "cat")));
    }
}
