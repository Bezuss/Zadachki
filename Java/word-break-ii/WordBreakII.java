import java.util.*;

public class WordBreakII {

    static List<String> wordBreak(String s, List<String> wordDict) {
        List<String> result = new ArrayList<>();
        Set<String> words = new HashSet<>(wordDict);
        build(s, 0, words, "", result);
        return result;
    }

    static void build(String s, int start, Set<String> words, String current, List<String> result) {
        if (start == s.length()) {
            result.add(current.trim());
            return;
        }
        for (int end = start + 1; end <= s.length(); end++) {
            String piece = s.substring(start, end);
            if (words.contains(piece)) {
                build(s, end, words, current + " " + piece, result);
            }
        }
    }

    public static void main(String[] args) {
        System.out.println(wordBreak("catsanddog", Arrays.asList("cat", "cats", "and", "sand", "dog")));
    }
}
