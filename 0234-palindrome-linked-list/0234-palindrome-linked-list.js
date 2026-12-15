/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function(head) {
    let slow = head;
    let fast = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    console.log(slow,fast)

    let curr=slow;
    let prev=null
    while(curr){
        let nextNode=curr.next;
        curr.next=prev;
        prev=curr;
        curr=nextNode
    }
    while(prev){
        if(head.val!==prev.val) return false;
        head=head.next;
        prev=prev.next
    }
    return true
};