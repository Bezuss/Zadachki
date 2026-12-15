import java.util.*;

public class AlienDictionary {

    static String order(String[] words) {
        Map<Character, Set<Character>> graph = new LinkedHashMap<>();
        Map<Character, Integer> indegree = new LinkedHashMap<>();
        for (String w : words) {
            for (char c : w.toCharArray()) {
                graph.putIfAbsent(c, new HashSet<>());
                indegree.putIfAbsent(c, 0);
            }
        }
        for (int i = 0; i + 1 < words.length; i++) {
            String a = words[i];
            String b = words[i + 1];
            int len = Math.min(a.length(), b.length());
            for (int j = 0; j < len; j++) {
                char x = a.charAt(j);
                char y = b.charAt(j);
                if (x != y) {
                    if (graph.get(x).add(y)) {
                        indegree.merge(y, 1, Integer::sum);
                    }
                    break;
                }
            }
        }
        System.out.println(graph);
        System.out.println(indegree);
        return "";
    }

    public static void main(String[] args) {
        System.out.println(order(new String[]{"wrt", "wrf", "er", "ett", "rftt"}));
    }
}
