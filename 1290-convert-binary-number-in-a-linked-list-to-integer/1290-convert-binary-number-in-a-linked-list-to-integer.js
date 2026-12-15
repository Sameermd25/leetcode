/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {number}
 */
var getDecimalValue = function(head) {
    let curr=head;
    let prev=null;
    while(curr){
        let nextNode=curr.next;
        curr.next=prev;
        prev=curr;
        curr=nextNode;
    }
    let x=0;
    let res=0;
    while(prev){
        res+=(prev.val)*Math.pow(2,x);
        x++;
        prev=prev.next
    }
    return res;
};