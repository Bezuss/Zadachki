import java.util.*;

public class WordBreakII {

    private final String s;
    private final Set<String> words;
    private final boolean[] reachable;
    private final Map<Integer, List<String>> memo = new HashMap<>();
    private int maxLen;

    private WordBreakII(String s, List<String> dict) {
        this.s = s;
        this.words = new HashSet<>(dict);
        for (String w : words) {
            maxLen = Math.max(maxLen, w.length());
        }
        this.reachable = new boolean[s.length() + 1];
        markReachable();
    }

    private void markReachable() {
        int n = s.length();
        reachable[n] = true;
        for (int i = n - 1; i >= 0; i--) {
            int limit = Math.min(n, i + maxLen);
            for (int j = i + 1; j <= limit; j++) {
                if (reachable[j] && words.contains(s.substring(i, j))) {
                    reachable[i] = true;
                    break;
                }
            }
        }
    }

    private List<String> solve(int start) {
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
            for (String rest : solve(end)) {
                result.add(rest.isEmpty() ? piece : piece + " " + rest);
            }
        }
        memo.put(start, result);
        return result;
    }

    static List<String> wordBreak(String s, List<String> wordDict) {
        WordBreakII solver = new WordBreakII(s, wordDict);
        if (!solver.reachable[0]) {
            return new ArrayList<>();
        }
        return solver.solve(0);
    }

    public static void main(String[] args) {
        System.out.println(wordBreak("catsanddog", Arrays.asList("cat", "cats", "and", "sand", "dog")));
        System.out.println(wordBreak("pineapplepenapple", Arrays.asList("apple", "pen", "applepen", "pine", "pineapple")));
        System.out.println(wordBreak("catsandog", Arrays.asList("cats", "dog", "sand", "and", "cat")));
        System.out.println(wordBreak("aaaaaaaa", Arrays.asList("a", "aa", "aaa")).size());
        System.out.println(wordBreak("", Arrays.asList("a")));
    }
}
